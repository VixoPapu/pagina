import React from "react";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import StatsBar from "@/components/landing/StatsBar";
import FeatureSection from "@/components/landing/FeatureSection";
import ScreenshotsSection from "@/components/landing/ScreenshotsSection";
import ReleasesSection from "@/components/landing/ReleasesSection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#16171B] text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <ScreenshotsSection />
      <FeatureSection />
      <ReleasesSection />
      <Footer />
    </div>
  );
}