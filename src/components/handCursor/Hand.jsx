'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';

const URL = '/models/hand.glb';
const X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1), ONE = new THREE.Vector3(1, 1, 1);
const about = (axis, a, p) =>
  new THREE.Matrix4().makeRotationAxis(axis, a).setPosition(p).multiply(new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z));
const clamp = THREE.MathUtils.clamp;
const ROWS = 18; // segments along the forearm
const CUT = 0.044; // wrist height in model units
const readToken = (name, fallback) => typeof window === 'undefined' ? fallback : getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

export default function Hand({ motion, layers, reduce, onReady }) {
  const { scene } = useGLTF(URL);
  const size = useThree((s) => s.size);
  const touching = useRef(false);

  const rig = useMemo(() => {
    const model = clone(scene);
    const material = new THREE.MeshLambertMaterial({ color: readToken('--hand-ink', '#2e2e32'), side: THREE.DoubleSide });
    let mesh;
    model.traverse((o) => {
      if (o.isSkinnedMesh) { mesh = o; o.material = material; o.frustumCulled = false; }
    });
    // Flatten the model's straight wrist stub so it can't poke out when the forearm angles away
    mesh.geometry = mesh.geometry.clone();
    const pos = mesh.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) if (pos.getY(i) > 0.046) pos.setY(i, 0.046);

    // Shading melts into solid black toward the wrist, so the palm and forearm meet with no visible seam
    const shade = Float32Array.from({ length: pos.count }, (_, i) => 1 - THREE.MathUtils.smoothstep(pos.getY(i), 0, 0.04));
    mesh.geometry.setAttribute('shade', new THREE.BufferAttribute(shade, 1));
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = 'attribute float shade;\nvarying float vShade;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvShade = shade;');
      shader.fragmentShader = 'varying float vShade;\n' +
        shader.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb *= vShade;');
    };

    const fadeMap = document.createElement('canvas');
    fadeMap.width = 4; fadeMap.height = 256;
    const g = fadeMap.getContext('2d'), ramp = g.createLinearGradient(0, 256, 0, 0);
    [[0, readToken('--hand-fade-start', '#fff')], [0.12, readToken('--hand-fade-soft', '#eee')], [0.4, readToken('--hand-fade-mid', '#888')], [0.72, readToken('--hand-fade-dark', '#222')], [1, readToken('--hand-fade-end', '#000')]].forEach(([at, c]) => ramp.addColorStop(at, c));
    g.fillStyle = ramp; g.fillRect(0, 0, 4, 256);
    const alphaMap = new THREE.CanvasTexture(fadeMap);
    const skin = new THREE.MeshBasicMaterial({ color: readToken('--hand-arm', '#000000'), alphaMap, transparent: true, depthWrite: false });
    // Slice the hand at the wrist joint: the forearm grows from exactly this outline
    const source = scene.getObjectByProperty('isSkinnedMesh', true).geometry;
    const at = source.attributes.position, idx = source.index, rim = [];
    for (let i = 0; i < idx.count; i += 3) {
      let exit, entry;
      for (let e = 0; e < 3; e++) {
        const a = idx.getX(i + e), b = idx.getX(i + ((e + 1) % 3));
        const ya = at.getY(a), yb = at.getY(b);
        if ((ya <= CUT) === (yb <= CUT)) continue;
        const point = [a, b, (CUT - ya) / (yb - ya)];
        if (ya <= CUT) exit = point; else entry = point;
      }
      if (exit) rim.push([exit, entry]);
    }

    const count = rim.length * 2 * (ROWS + 1), uvs = new Float32Array(count * 2), faces = [];
    rim.forEach((_, n) => {
      const base = n * 2 * (ROWS + 1);
      for (let r = 0; r <= ROWS; r++) {
        uvs[(base + r * 2) * 2 + 1] = uvs[(base + r * 2 + 1) * 2 + 1] = r / ROWS;
        if (r === ROWS) continue;
        const a = base + r * 2, b = a + 1;
        faces.push(b, a, a + 2, b, a + 2, b + 2);
      }
    });
    const tube = new THREE.BufferGeometry();
    tube.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    tube.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    tube.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    tube.setIndex(faces);
    const arm = new THREE.Mesh(tube, skin);
    arm.frustumCulled = false;

    const fingers = ['index-finger', 'middle-finger', 'ring-finger', 'pinky-finger'].map((n) =>
      ['phalanx-proximal', 'phalanx-intermediate', 'phalanx-distal', 'tip'].map((part) => {
        const bone = model.getObjectByName(`${n}-${part}`);
        return { bone, p: bone.position.clone(), q: bone.quaternion.clone() };
      }),
    );
    const thumb = ['metacarpal', 'phalanx-proximal', 'phalanx-distal', 'tip'].map((part) => {
      const bone = model.getObjectByName(`thumb-${part}`);
      return { bone, p: bone.position.clone(), q: bone.quaternion.clone() };
    });
    const tips = [...fingers.map((f) => f[3].bone), model.getObjectByName('thumb-tip')];
    const verts = Array.from({ length: mesh.geometry.attributes.position.count }, () => new THREE.Vector3());
    // Turns the model so the palm faces the viewer with fingers up
    const basis = new THREE.Matrix4()
      .set(0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 0, 0, 0, 1)
      .multiply(new THREE.Matrix4().makeTranslation(-0.039, 0.005, -0.008));
    const root = new THREE.Group(), turn = new THREE.Group();
    turn.matrixAutoUpdate = false;
    turn.matrix.copy(basis);
    turn.add(model);
    root.add(turn);
    const armVerts = Array.from({ length: count }, () => new THREE.Vector3());
    return { root, turn, arm, skin, alphaMap, mesh, material, fingers, thumb, tips, verts, armVerts, rim };
  }, [scene]);

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  useEffect(() => () => {
    [rig.material, rig.skin, rig.alphaMap, rig.arm.geometry, rig.mesh.geometry].forEach((r) => r.dispose());
  }, [rig]);

  useFrame(({ clock }) => {
    const { canvas, inverted, marks, stage } = layers;
    const seen = clamp(motion.presence.get(), 0, 1);
    rig.root.visible = rig.arm.visible = seen > 0.01;
    canvas.current.style.opacity = Math.min(1, seen * 1.8) * THREE.MathUtils.lerp(0.74, 1, clamp(motion.press.get(), 0, 1));
    inverted.current.style.opacity = seen ** 3;
    if (!rig.root.visible) {
      marks.current.forEach((el) => (el.style.opacity = 0));
      return;
    }

    const x = motion.x.get(), y = motion.y.get(), press = motion.press.get();
    const near = clamp(press, 0, 1), t = clock.elapsedTime;
    const { width: W, height: H } = size;
    const S = clamp(Math.min(W, H) * 0.17, 90, 142) * (motion.touch.current ? 0.85 : 1);
    const grow = (0.94 + press * 0.2) * (reduce ? 1 : 0.35 + 0.65 * seen);
    const vx = reduce ? 0 : motion.x.getVelocity(), vy = reduce ? 0 : motion.y.getVelocity();

    const side = clamp((x - W / 2) / (W / 2), -1, 1), reach = Math.abs(side);

    const away = reduce ? 0 : 1 - seen; // 0 = at the glass, 1 = back with the body
    rig.root.position.set((x - W / 2) * (1 - away * 0.25), H / 2 - y - away * S * 0.9, 0);
    // the forearm is farthest from the glass: it appears last and fades first
    rig.skin.opacity = THREE.MathUtils.smoothstep(seen, 0.45, 1);
    rig.root.rotation.set(
      clamp(vy * 0.00025, -0.35, 0.35) * 0.6 + 0.06 + press * 0.03 + (reduce ? 0 : (1 - seen) * 0.6),
      vx * 0.00012 + side * 0.12 + (reduce ? 0 : Math.sin(t * 0.6) * 0.07 * (1 - near) + (1 - seen) * 0.75),
      clamp(-vx * 0.0002, -0.3, 0.3) - side * 0.65 + (reduce ? 0 : Math.sin(t * 0.85 + 1) * 0.025 * (1 - near) + (1 - seen) * 0.3),
    );
    rig.root.scale.setScalar(S * 11.3 * grow);

    // Relaxed hand: each joint breathes at its own pace and trails behind when the hand moves
    const drag = reduce ? 0 : Math.min(Math.hypot(vx, vy) * 0.00006, 0.09);
    const breathe = (seed) => (reduce ? 0 : Math.sin(t * 1.7 + seed) * 0.65 + Math.sin(t * 0.73 + seed * 2.3) * 0.35);
    // while the palm is held on the glass, nothing moves on its own
    const idle = (seed) => (motion.press.get() > 0.5 ? 0 : breathe(seed) * (1 - near));
    // 0 while far behind the glass (fingers gathered), 1 when it has arrived (fingers spread)
    const open = reduce ? 1 : THREE.MathUtils.smoothstep(seen, 0.5, 0.98), closed = 1 - open;
    const pose = (chainBones, turnAt) => {
      const chain = new THREE.Matrix4();
      chainBones.forEach(({ bone, p, q }, n) => {
        if (n < 3) turnAt(n).forEach(([axis, angle]) => chain.multiply(about(axis, angle, p)));
        new THREE.Matrix4().compose(p, q, ONE).premultiply(chain).decompose(bone.position, bone.quaternion, new THREE.Vector3());
      });
    };
    rig.fingers.forEach((finger, i) => {
      const relaxed = THREE.MathUtils.lerp([0.035, 0.01, -0.025, -0.07][i], [-0.06, -0.012, 0.04, 0.11][i], closed);
      const spread = THREE.MathUtils.lerp(relaxed, [0.17, 0.045, -0.1, -0.24][i], near) // pressed flat: fingers straight and open
        + idle(i * 2.1) * 0.022 * (i - 1.5);
      pose(finger, (n) => {
        const rest = [0.07, 0.13, 0.09][n] * (0.75 + i * 0.22);
        const curl = -((rest + idle(i * 1.25 + n * 0.45) * 0.075 + drag * (1 + i * 0.2) + closed * (0.2 + i * 0.04)) * (1 - near) + near * 0.015);
        return n === 0 ? [[X, spread], [Z, curl]] : [[Z, curl]];
      });
    });
    // Thumb sits closer to the palm, and opens a little when pressing on the glass
    pose(rig.thumb, (n) => {
      const flex = -((0.07 + idle(5 + n) * 0.06 + drag * 0.7 + closed * 0.2) * (1 - near) + near * 0.02);
      return n === 0 ? [[X, -((0.1 + closed * 0.28 + idle(6) * 0.04) * (1 - near) - near * 0.1)], [Z, flex]] : [[Z, flex]];
    });
    rig.root.updateMatrixWorld(true);

    // Exact silhouette: every front-facing triangle becomes part of the clip path
    const { geometry } = rig.mesh;
    rig.verts.forEach((v, i) => {
      v.fromBufferAttribute(geometry.attributes.position, i);
      rig.mesh.applyBoneTransform(i, v);
      v.applyMatrix4(rig.mesh.matrixWorld);
    });
    const px = (v) => (v.x + W / 2).toFixed(1);
    const py = (v) => (H / 2 - v.y + window.scrollY).toFixed(1);
    const index = geometry.index;
    let path = '';
    for (let i = 0; i < index.count; i += 3) {
      const a = rig.verts[index.getX(i)], b = rig.verts[index.getX(i + 1)], c = rig.verts[index.getX(i + 2)];
      if ((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) <= 0) continue;
      path += `M${px(a)} ${py(a)}L${px(b)} ${py(b)} ${px(c)} ${py(c)}Z`;
    }
    // Forearm: starts exactly on the wrist edge, then bends toward a body behind the screen centre
    const down = new THREE.Vector3(0, -1, 0).applyQuaternion(rig.root.quaternion);
    const aim = new THREE.Vector3(-side * 1.2 - vx * 0.0001, -0.62 * reach, -(1 - reach * 0.15)).normalize();
    aim.lerp(down, 0.72 * reach).normalize(); // keep the arm close to the hand's own line, so the wrist never kinks
        rig.alphaMap.repeat.y = 1.05 + 1.9 * (1 - reach); // fade sooner at the centre, where the arm points into depth
    const length = (1.1 + 0.55 * reach) * S * grow;
    const centre = new THREE.Vector3(), point = new THREE.Vector3();
    const onRim = ([a, b, w]) => point.copy(rig.verts[a]).lerp(rig.verts[b], w);
    rig.rim.forEach(([a]) => centre.add(onRim(a)));
    centre.divideScalar(rig.rim.length);
    const full = new THREE.Quaternion().setFromUnitVectors(down, aim), turnBy = new THREE.Quaternion();
    const spine = centre.clone(), heading = new THREE.Vector3(), offset = new THREE.Vector3();
    const armGeo = rig.arm.geometry, position = armGeo.attributes.position, normal = armGeo.attributes.normal;
    for (let r = 0; r <= ROWS; r++) {
      const f = r / ROWS, bend = THREE.MathUtils.smoothstep(f, 0, 0.1 + 0.12 * reach);
      turnBy.identity().slerp(full, bend);
      if (r) spine.addScaledVector(heading.copy(down).applyQuaternion(turnBy), length / ROWS);
      rig.rim.forEach((edge, n) => {
        edge.forEach((vertex, side2) => {
          const k = n * 2 * (ROWS + 1) + r * 2 + side2;
          offset.copy(onRim(vertex)).sub(centre).multiplyScalar(1 - 0.04 * Math.sin(Math.PI * Math.min(f / 0.3, 1)) + 0.2 * reach * THREE.MathUtils.smoothstep(f, 0.2, 1) - 0.18 * (1 - reach) * f).applyQuaternion(turnBy); // narrows with distance
          rig.armVerts[k].copy(spine).add(offset);
          position.setXYZ(k, rig.armVerts[k].x, rig.armVerts[k].y, rig.armVerts[k].z);
          offset.addScaledVector(heading.copy(down).applyQuaternion(turnBy), -offset.dot(heading)).normalize();
          normal.setXYZ(k, offset.x, offset.y, offset.z);
        });
      });
    }
    position.needsUpdate = normal.needsUpdate = true;

    const uv = armGeo.attributes.uv, ai = armGeo.index;
    for (let i = 0; i < ai.count; i += 3) {
      const ids = [ai.getX(i), ai.getX(i + 1), ai.getX(i + 2)];
      if (ids.some((n) => uv.getY(n) > 0.55)) continue;
      const [a, b, c] = ids.map((n) => rig.armVerts[n]);
      if ((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) <= 0) continue;
      path += `M${px(a)} ${py(a)}L${px(b)} ${py(b)} ${px(c)} ${py(c)}Z`;
    }
    inverted.current.style.clipPath = `path("${path || 'M0 0'}")`;

    // Inversion is strongest on the palm and dissolves toward the wrist and forearm
    const soften = `radial-gradient(ellipse ${S * 2.1 * grow}px ${S * 1.55 * grow}px at ${x}px ${y + window.scrollY - S * 0.4 * grow}px,var(--palm-mask-core) 56%,var(--palm-mask-strong) 66%,var(--palm-mask-mid) 78%,var(--palm-mask-soft) 90%,transparent 96%)`;
    inverted.current.style.maskImage = inverted.current.style.webkitMaskImage = soften;
    // The wave starts only when the palm itself reaches the glass, from the middle of the palm
    if (!touching.current && near > 0.6 && seen > 0.85) {
      touching.current = true;
      if (!reduce) {
        const palm = new THREE.Vector3(), joint = new THREE.Vector3();
        const joints = [...rig.fingers.map((finger) => finger[0].bone), rig.mesh.skeleton.bones.find((b) => b.name === 'wrist')];
        joints.forEach((bone) => palm.add(bone.getWorldPosition(joint)));
        palm.divideScalar(joints.length);
        const size0 = S * 1.3;
        const wave = document.createElement('div');
        wave.style.cssText = `position:absolute;left:${palm.x + W / 2 - size0 / 2}px;top:${H / 2 - palm.y - size0 / 2}px;width:${size0}px;height:${size0}px;opacity:0;` +
          'background:radial-gradient(closest-side,transparent 52%,var(--ripple-edge) 70%,var(--ripple-highlight) 82%,transparent 100%)';
        stage.current.append(wave);
        wave.animate([{ transform: 'scale(.5)', opacity: 0 }, { opacity: 0.85, offset: 0.2 }, { transform: 'scale(2.8)', opacity: 0 }],
          { duration: 1000, easing: 'ease-out' }).onfinish = () => wave.remove();
      }
    } else if (near < 0.2) touching.current = false;

    const blur = Math.max(0.3, 2.1 - near * 1.8) + (reduce ? 0 : (1 - seen) * 17);
    canvas.current.style.filter = `blur(${blur}px) drop-shadow(0 ${S * 0.08}px ${S * (0.2 - near * 0.14)}px var(--shadow-canvas))`;

    rig.tips.forEach((bone, i) => {
      bone.getWorldPosition(point);
      const d = S * 0.34 * (0.5 + near * 0.5);
      Object.assign(marks.current[i].style, { width: `${d}px`, height: `${d}px`, opacity: near * seen * 0.8,
        transform: `translate(${point.x + W / 2 - d / 2}px, ${H / 2 - point.y - d / 2}px)` });
    });
  });

  return (
    <>
      <primitive object={rig.root} />
      <primitive object={rig.arm} />
    </>
  );
}
useGLTF.preload(URL);
