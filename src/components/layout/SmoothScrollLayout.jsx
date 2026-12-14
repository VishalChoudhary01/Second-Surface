"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import PalmGlasses from "../handCursor/PalmGlass";

export default function SmoothScrollLayout({ children, onIntroComplete }) {
  return (
    <ReactLenis root>
      <PalmGlasses onIntroComplete={onIntroComplete}>{children}</PalmGlasses>
    </ReactLenis>
  );
}
