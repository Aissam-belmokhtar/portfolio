"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ProfileImageProps {
  src: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: "w-20 h-20",
  md: "w-32 h-32",
  lg: "w-48 h-48",
  xl: "w-64 h-64",
};

export default function ProfileImage({ src, alt, size = "lg", className = "" }: ProfileImageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`relative group ${className}`}
    >
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 via-purple-500/20 to-transparent blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Animated border ring */}
      <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary via-purple-500 to-primary opacity-40 group-hover:opacity-70 transition-opacity duration-500 animate-pulse" />

      {/* Second rotating ring */}
      <div className="absolute -inset-2 rounded-full border border-primary/20 group-hover:border-primary/40 transition-colors duration-500" 
        style={{ animation: "spin 8s linear infinite" }}
      />

      {/* Image container */}
      <div className={`relative ${sizeMap[size]} rounded-full overflow-hidden border-2 border-white/10 group-hover:border-primary/50 transition-colors duration-500`}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 128px, 256px"
          priority
        />

        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
      </div>

      {/* Status dot */}
      <div className="absolute bottom-2 right-2 w-5 h-5 bg-background rounded-full flex items-center justify-center">
        <div className="w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-background shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
      </div>
    </motion.div>
  );
}
