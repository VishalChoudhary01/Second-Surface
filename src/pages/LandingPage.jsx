"use client";

import { useState } from "react";
import SmoothScrollLayout from "../components/layout/SmoothScrollLayout";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import LandingSections from "../components/sections/LandingSections";

export default function LandingPage() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <SmoothScrollLayout onIntroComplete={() => setIntroComplete(true)}>
      <div id="top">
        <Header />

        <div className="select-none">
          <LandingSections introComplete={introComplete} />
        </div>

        <Footer />
      </div>
    </SmoothScrollLayout>
  );
}
