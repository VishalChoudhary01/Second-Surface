"use client";

import { MotionConfig } from "motion/react";
import { storySections } from "../../data/landing";
import HeroSection from "./HeroSection";
import MethodSection from "./MethodSection";
import ContentSection from "./ContentSection";
import InteractionSection from "./InteractionSection";
import DetailSection from "./DetailSection";
import ClosingSection from "./ClosingSection";

export default function LandingSections({ introComplete }) {
  return (
    <main id="top" className="mx-auto w-full max-w-7xl px-page-x text-current">
      <MotionConfig reducedMotion="user">
        {/* 01 — Hero */}
        <HeroSection introComplete={introComplete} />

        {/* Method cards */}
        <MethodSection />

        
      </MotionConfig>

      {/* 02–05 — Story */}
      {storySections.map((section) => (
        <ContentSection key={section.id} {...section} />
      ))}

      {/* 06 — Interaction guide */}
      <InteractionSection />

      {/* 07 — Detail and atmosphere */}
      <DetailSection />

      {/* 08 — Closing */}
      <ClosingSection />
    </main>
  );
}
