"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/app/components/SectionLabel";
import SkillCard from "@/app/components/SkillCard";
import type { Skill } from "@/app/types";

const skills: Skill[] = [
  {
    id: "frontend",
    name: "Frontend Architecture",
    description:
      "Building reactive, performant interfaces with React and Next.js. Server Components, App Router, and modern patterns.",
    icon: "⚡",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    id: "design",
    name: "Design Systems",
    description:
      "Crafting beautiful, consistent UIs with Tailwind CSS. Utility-first approach for rapid, maintainable styling.",
    icon: "🎨",
    tags: ["Tailwind CSS", "CSS Grid", "Framer Motion"],
  },
  {
    id: "backend",
    name: "Backend Engineering",
    description:
      "Scalable REST APIs and server logic with Node.js and Express. Clean architecture and optimal performance.",
    icon: "🔧",
    tags: ["Node.js", "Express", "REST API"],
  },
  {
    id: "database",
    name: "Data Layer",
    description:
      "Structured data modeling and complex queries. Relational database design for robust, scalable applications.",
    icon: "🗄️",
    tags: ["SQL", "PostgreSQL", "Prisma"],
  },
  {
    id: "ai",
    name: "AI & Prompt Engineering",
    description:
      "Designing precise prompts that unlock LLM potential. Building AI-native features and intelligent automation.",
    icon: "🤖",
    tags: ["Prompt Engineering", "OpenAI API", "LLM Integration"],
  },
  {
    id: "js",
    name: "JavaScript Ecosystem",
    description:
      "Deep expertise in modern JavaScript. ES6+, async patterns, and the entire npm ecosystem at your service.",
    icon: "🚀",
    tags: ["JavaScript", "ES6+", "npm"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="mb-16">
        <SectionLabel number="02" label="Expertise" />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Technical Arsenal
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-muted max-w-xl leading-relaxed"
        >
          A curated stack chosen for performance, developer experience, and the ability
          to ship AI-powered products fast.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, index) => (
          <SkillCard key={skill.id} skill={skill} index={index} />
        ))}
      </div>
    </section>
  );
}
