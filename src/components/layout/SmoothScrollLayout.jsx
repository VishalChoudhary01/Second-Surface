"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import PalmGlasses from "../handCursor/PalmGlass";
import CustomScrollbar from "./CustomScrollbar";

const LENIS_OPTIONS = {
  // Route every same-page hash link through Lenis instead of native instant jumps.
  anchors: true,
};

export default function SmoothScrollLayout({ children, onIntroComplete }) {
  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <PalmGlasses onIntroComplete={onIntroComplete}>{children}</PalmGlasses>
      <CustomScrollbar />
    </ReactLenis>
  );
}
