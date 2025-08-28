"use client"
import Spotlight from "@/components/common.tsx/Spotlight";
import Footer from "../(landing)/components/FooterSection";
import Navbar from "../(landing)/components/Navbar";
import TeamSection from "./components/team-section";
import VisionHeroSection from "./components/vision-hero-section";
import { motion } from "motion/react";
export default function VisionPage() {
  return (
    <motion.div 
        initial = {{
            // x:-40,
            opacity : 0
        }}
        animate = {{
            // x:0
            opacity : 1,
        }}

        transition={{
            duration : 0.6
        }}
        exit={{
            opacity : 0
        }}

    className="min-h-screen bg-background">
        <motion.div
          initial = {{
            opacity : 0,
          }}
          animate = {{
            opacity : 1,
          }}
          transition={{
            duration : 1
          }}
        >
        
        <Spotlight></Spotlight>
          </motion.div>
      <Navbar />
      <main>
        <VisionHeroSection />
        <TeamSection />
      </main>
      <Footer />
    </motion.div>
  )
}
