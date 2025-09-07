"use client";

import { FaStethoscope, FaUserMd, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import OverviewSection from "@/components/OverviewSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";

export default function Home() {
  return (
    <main >
      <HeroSection />
      <OverviewSection />
      <AboutSection />
      <ServicesSection />
      
    </main>
  );
}
