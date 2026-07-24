"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/app/types";

interface SkillCardProps {
  skill: Skill;
  index: number;
}

export default function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="glass glow-border rounded-2xl p-8 transition-all duration-400 hover:border-primary/30 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
    >
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-2xl">
        {skill.icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
      <p className="text-muted text-sm leading-relaxed mb-4">{skill.description}</p>
      <div className="flex flex-wrap gap-2">
        {skill.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 bg-white/5 border border-border rounded-full text-xs font-mono text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
