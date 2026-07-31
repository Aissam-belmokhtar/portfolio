"use client";

import { motion } from "framer-motion";
import NeuralCanvas from "@/app/components/NeuralCanvas";
import ScrollIndicator from "@/app/components/ScrollIndicator";
import ProfileImage from "@/app/components/ProfileImage";

export default function HeroSection() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      <NeuralCanvas />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="inline-flex items-center gap-2 px-5 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm text-primary font-mono tracking-wide mb-8"
        >
          <span className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_#06b6d4] animate-pulse-glow" />
          Available for work
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
        >
          <span className="text-gradient">Full-Stack Developer</span>
          <br />
          <span className="text-gradient">& AI Prompt Engineer</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          I craft intelligent digital experiences at the intersection of modern web
          development and artificial intelligence. Building the future, one prompt and
          one component at a time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a
            href="#projects"
            onClick={(e) => handleNavClick(e, "#projects")}
            className="px-8 py-3.5 bg-primary text-black font-semibold rounded-xl hover:-translate-y-0.5 transition-all duration-300 hover:shadow-[0_0_50px_rgba(6,182,212,0.4)]"
          >
            View My Work →
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="px-8 py-3.5 bg-transparent text-text font-semibold rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all duration-300 backdrop-blur-lg"
          >
            Get In Touch
          </a>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
