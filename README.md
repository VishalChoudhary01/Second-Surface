<!-- Project identity -->
<p align="center">
  <img
    src="public/logo/second-surface-logo-light-preview.png"
    alt="Second Surface mark"
    width="64"
    height="64"
  />
</p>

<h1 align="center">Second Surface</h1>

<p align="center">
  <strong>An interactive 3D experience about presence, distance, and contact beyond the canvas.</strong>
</p>

<p align="center">
  A digital surface that responds to your movement. Follow the hand, approach the glass, and press back.
</p>

<p align="center">
  <a href="https://second-surface.vercel.app/"><strong>Explore the live experience ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/VishalChoudhary01/Second-Surface">View source</a>
</p>

<p align="center">
  React · Three.js · React Three Fiber · Motion · Lenis · Tailwind CSS 4
</p>

---

## About the project

**Second Surface** is an experimental interactive landing-page experience built around the illusion of a presence on the other side of a glass-like canvas.

A real-time 3D hand follows the visitor's pointer. Its position, scale, orientation, depth, and finger pose respond to movement and pressure. When the visitor presses toward the canvas, the hand approaches the surface and creates a short expanding ripple.

The experience combines a skinned 3D model, a procedurally shaped forearm, a clipped inverted page layer, spring-based motion, and smooth scrolling into one continuous interaction.

## Experience highlights

- **Pointer-responsive 3D hand** — a skinned hand model tracks pointer movement with spring-smoothed position and presence values.
- **Depth and approach** — the hand appears to move between a distant resting position and the glass surface.
- **Finger articulation** — finger joints curl, relax, spread, and straighten as the hand approaches or presses against the canvas.
- **Custom forearm geometry** — the visible arm grows from the wrist outline and bends with the hand instead of appearing as a disconnected model.
- **Palm-based page inversion** — a second, non-interactive copy of the page is clipped to the hand silhouette. Content appears inverted only beneath the palm and fades toward the wrist.
- **Contact ripple** — pressing the surface creates a radial wave that expands and fades from the palm.
- **Fingertip markers** — subtle markers respond to contact pressure.
- **Smooth scrolling** — Lenis drives page scrolling and keeps the custom scrollbar synchronized.
- **Custom scrollbar** — a theme-aware track and draggable thumb replace the browser scrollbar. The thumb has a spring hover response, grows slightly thicker and taller, and turns white.
- **Animated introduction** — the preloader waits for the WebGL canvas and hand model to become ready before revealing the hero.
- **Responsive layout and reduced motion** — the page adapts across screen sizes and respects the user's reduced-motion preference.

## Try the interactions

Open the page and experiment with the following gestures:

| Gesture | Response |
| --- | --- |
| Move the pointer | The hand follows the pointer across the canvas. |
| Move closer to the canvas | The hand becomes more present and approaches the surface. |
| Move away | The hand gradually retreats behind the canvas. |
| Press and hold | The hand reaches forward, the fingers open, and a ripple appears. |
| Release | The pressure state relaxes and the hand returns toward its resting pose. |
| Drag the scrollbar thumb | The page moves to the corresponding scroll position. |
| Click the scrollbar track | The page jumps to the selected vertical position. |
| Focus the scrollbar and use arrow or page keys | Scroll through the page with keyboard controls. |
| Use Home or End on the scrollbar | Move to the start or end of the page. |

On touch devices, the interaction uses pointer events. The hand follows the touch position while pressed and fades away after the touch is released.

---

## Technology

| Technology | Role |
| --- | --- |
| React 19 | UI composition and component state |
| Vite 8 | Development server and production bundling |
| Tailwind CSS 4 | Utility styling and design-token utilities |
| Motion | Spring values, transitions, gestures, and entrance animations |
| Three.js | 3D scene, skinned mesh, geometry, materials, and animation loop |
| React Three Fiber | React renderer for the Three.js canvas |
| React Three Drei | GLTF model loading |
| Lenis | Smooth scrolling and scroll-state integration |
| React Icons | Interface icons |

## Getting started

### Requirements

- Node.js with npm
- A modern browser with WebGL 2 support for the full 3D hand experience

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite prints the local development URL in the terminal.

### Create a production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Run lint

```bash
npm run lint
```

---

## How the experience is built

### 1. Application and page composition

The active Vite entry is `index.html`, which loads `src/main.jsx`. That file imports the global stylesheet and mounts `App.jsx`. The app renders `LandingPage.jsx`, which composes the page inside the scrolling and canvas interaction providers.

```text
index.html
└── src/main.jsx
    ├── src/index.css
    └── src/App.jsx
        └── src/pages/LandingPage.jsx
            └── SmoothScrollLayout
                ├── PalmGlass
                │   ├── Header
                │   ├── LandingSections
                │   └── Footer
                └── CustomScrollbar
```

### 2. Three.js hand and canvas interaction

The 3D experience is split into two focused components:

- `src/components/handCursor/PalmGlass.jsx` owns the interaction lifecycle, pointer events, Motion values, the React Three Fiber canvas, the duplicated inverted content layer, and the preloader hand-off.
- `src/components/handCursor/Hand.jsx` owns the 3D hand rig, model geometry, finger and thumb poses, forearm mesh, silhouette generation, fingertip positions, and contact ripple trigger.

The hand model is loaded from `public/models/hand.glb`. React Three Drei's `useGLTF` loads the model and Three.js' skeleton utilities clone its skinned scene before it is modified.

The pointer's X/Y coordinates, press state, and presence are represented as Motion values. Springs smooth the pointer response and the hand's approach or retreat. The hand component reads those values in the React Three Fiber frame loop and updates its transform and finger bones.

The forearm is constructed from the hand's wrist boundary. Its vertices are updated along a curved path so that it stays visually connected as the hand rotates and moves. The hand's visible triangles are also projected into a clip path. That path controls the duplicate page layer, creating the palm-shaped inversion effect without making the duplicate interactive.

When the palm reaches the surface while pressed, a radial wave is added to the canvas layer. It expands and fades, then removes itself from the DOM.

### 3. Palm inversion and content markers

The normal page is rendered once as the interactive content. A second copy is placed inside the `data-palm-inverted` layer and marked `inert` and `aria-hidden`.

The inversion styles are defined in `PalmGlass.jsx`:

- `data-palm="solid"` marks elements that should become solid light surfaces with dark content inside the inverted region.
- `data-palm="card"` marks cards that should become dark surfaces under the palm.
- Other content inherits the inverted foreground treatment.

Keep the duplicate layer decorative. Add interactive behavior to the primary page, not to the inverted copy.

### 4. Smooth scrolling and custom scrollbar

`src/components/layout/SmoothScrollLayout.jsx` wraps the page with Lenis' root React integration and mounts `CustomScrollbar.jsx`.

The custom scrollbar:

- Listens to Lenis scroll progress and reflects it through a spring-driven thumb.
- Re-measures the track when the document or viewport changes size.
- Supports pointer dragging and track clicking.
- Supports `ArrowUp`, `ArrowDown`, `PageUp`, `PageDown`, `Home`, and `End`.
- Exposes scrollbar role and current progress to assistive technology.
- Uses the shared color and spacing tokens for its track, thumb, and hit area.
- Expands with a spring response on hover/focus and changes to white.

The browser's native scrollbar is hidden in `src/index.css`, leaving the custom control as the visible scrollbar.

### 5. Preloader and hero reveal

`PalmGlass.jsx` checks for WebGL 2 support and tracks when both the canvas and the hand model are ready. The preloader is removed after those readiness signals are received. A 15-second fallback prevents a slow model load from trapping the visitor on the loading screen.

The preloader lives in `src/components/layout/Preloader.jsx`. Its animated brand mark and progress accent use Motion. When the preloader exits, the intro-complete callback enables the hero entrance sequence in `HeroSection.jsx`.

### 6. Page sections and content

`src/components/sections/LandingSections.jsx` assembles the page in this order:

1. Hero
2. Method cards
3. Five narrative sections from `src/data/landing.js`
4. Interaction guide
5. Detail and atmosphere
6. Closing section

The header provides desktop navigation and an animated mobile menu. The footer repeats the main section links and includes a back-to-top anchor.

---

## Project structure

```text
Second-Surface/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── logo/
│   │   ├── second-surface-logo-light-preview.png
│   │   ├── second-surface-mark-preview.png
│   │   ├── second-surface-mark.svg
│   │   └── second-surface-mark-reverse.svg
│   └── models/
│       └── hand.glb
│
├── src/
│   ├── assets/
│   │   └── hero.png
│   │
│   ├── components/
│   │   ├── brand/
│   │   │   ├── BrandLockup.jsx
│   │   │   └── BrandMark.jsx
│   │   │
│   │   ├── handCursor/
│   │   │   ├── Hand.jsx
│   │   │   └── PalmGlass.jsx
│   │   │
│   │   ├── layout/
│   │   │   ├── CustomScrollbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Preloader.jsx
│   │   │   └── SmoothScrollLayout.jsx
│   │   │
│   │   └── sections/
│   │       ├── shared/
│   │       │   ├── ArrowLink.jsx
│   │       │   └── Eyebrow.jsx
│   │       ├── ClosingSection.jsx
│   │       ├── ContentSection.jsx
│   │       ├── DetailSection.jsx
│   │       ├── HeroSection.jsx
│   │       ├── InteractionSection.jsx
│   │       ├── LandingSections.jsx
│   │       └── MethodSection.jsx
│   │
│   ├── data/
│   │   └── landing.js
│   │
│   ├── pages/
│   │   └── LandingPage.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Directory responsibilities

| Path | Responsibility |
| --- | --- |
| `public/logo/` | Brand mark SVGs and logo preview artwork |
| `public/models/` | Runtime 3D model assets |
| `src/components/brand/` | Reusable inline brand mark and lockup components |
| `src/components/handCursor/` | 3D hand, pointer tracking, palm inversion, and contact effects |
| `src/components/layout/` | Header, footer, preloader, Lenis wrapper, and custom scrollbar |
| `src/components/sections/` | Landing-page sections and shared section UI |
| `src/data/` | Story copy, interaction steps, method cards, and shared button classes |
| `src/pages/` | Page-level composition |
| `src/index.css` | Global styles and the source of truth for design tokens |

> **Note:** The repository also contains a root-level `page.jsx` from an earlier page structure. The active Vite app starts at `index.html` → `src/main.jsx` → `src/App.jsx`; the root-level file is not part of that entry path.

---

## Design tokens

The design system is centralized in `src/index.css`. Components use semantic Tailwind utilities instead of repeating the same visual values.

The root custom properties cover:

- Canvas, content, card, and inverted surface colors.
- Borders, menu shadow, and canvas shadow.
- Hand material, light, and gradient colors used by the Three.js renderer.
- Palm mask and contact ripple colors.
- Scrollbar track, thumb, hover, and geometry.
- Responsive page gutters, header height, section rhythm, card spacing, navigation, loader, and footer spacing.
- Responsive typography sizes for hero, section headings, body copy, eyebrow labels, navigation, and branding.

The `@theme inline` block exposes these CSS variables as Tailwind CSS 4 utilities. When changing the visual system, update the root tokens first and keep the semantic utility names stable.

## Accessibility and graceful degradation

- The custom scrollbar exposes its position and supports keyboard navigation.
- Navigation controls have labels, expanded state, and focus-visible styling.
- The decorative inverted content layer is hidden from assistive technology and marked inert.
- Motion components use the user's reduced-motion preference where applicable.
- If WebGL 2 is unavailable, the preloader is dismissed so the normal page content remains accessible.
- A loading timeout provides a fallback if the 3D experience takes unusually long to initialize.

## Useful implementation notes

- Keep the hand model at `public/models/hand.glb`; the renderer currently loads it from `/models/hand.glb`.
- The custom scrollbar depends on the root Lenis instance. Keep it inside `ReactLenis` so `useLenis()` can read the active scroller.
- The duplicate palm-inverted layer mirrors the page structure. Keep it visually synchronized with the primary content and avoid adding focusable controls to the duplicate.
- Keep global colors and reusable layout values in `src/index.css`. Leave one-off 3D transforms, geometry calculations, and animation mechanics close to the components that own them.

---

## License

No license file is currently included in the repository. Contact the repository owner before reusing or redistributing the project or its assets.
