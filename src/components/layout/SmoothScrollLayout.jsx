"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import PalmGlasses from "../handCursor/PalmGlass";

export default function SmoothScrollLayout({ children }) {
  return (
    <ReactLenis root>
      <PalmGlasses>{children}</PalmGlasses>
    </ReactLenis>
  );
}
