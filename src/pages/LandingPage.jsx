"use client";

import SmoothScrollLayout from "../components/layout/SmoothScrollLayout";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import LandingSections from "../components/sections/LandingSections";

export default function LandingPage() {
  return (
    <SmoothScrollLayout>
      <Header />

      <div className="px-[5vw] select-none">
        <LandingSections />
      </div>

      <Footer />
    </SmoothScrollLayout>
  );
}

