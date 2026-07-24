"use client";

import { motion } from "framer-motion";

interface SectionLabelProps {
  number: string;
  label: string;
  centered?: boolean;
}

export default function SectionLabel({ number, label, centered = false }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: centered ? 0 : -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={`flex items-center gap-4 font-mono text-sm text-primary tracking-[2px] uppercase mb-4 ${
        centered ? "justify-center" : ""
      }`}
    >
      <span>
        {number} — {label}
      </span>
      <span
        className="h-px flex-1 max-w-[100px]"
        style={{
          background: "linear-gradient(90deg, rgba(255,255,255,0.08), transparent)",
        }}
      />
    </motion.div>
  );
}
