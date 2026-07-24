"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/app/components/SectionLabel";
import ProjectCard from "@/app/components/ProjectCard";
import type { Project } from "@/app/types";

const projects: Project[] = [
  {
    id: "intelli-chat",
    title: "IntelliChat Platform",
    description:
      "A real-time AI chat application with context-aware responses, built with Next.js 14, streaming LLM responses, and PostgreSQL for conversation history.",
    image: "AI Chat Interface",
    tags: ["Next.js 14", "OpenAI API", "PostgreSQL", "Tailwind"],
    liveUrl: "#",
    sourceUrl: "#",
    featured: true,
  },
  {
    id: "nexus-commerce",
    title: "Nexus Commerce",
    description:
      "Full-stack e-commerce platform with AI-powered product recommendations, real-time inventory, and Stripe integration.",
    image: "E-Commerce Dashboard",
    tags: ["React", "Node.js", "SQL", "Stripe"],
    liveUrl: "#",
    sourceUrl: "#",
  },
  {
    id: "prompt-forge",
    title: "PromptForge",
    description:
      "A collaborative prompt engineering workspace. Version control for prompts, A/B testing, and team sharing features.",
    image: "Prompt Management Tool",
    tags: ["Next.js", "Express", "MongoDB", "AI"],
    liveUrl: "#",
    sourceUrl: "#",
  },
  {
    id: "data-viz",
    title: "DataViz Pro",
    description:
      "Interactive data visualization dashboard with real-time analytics, custom chart components, and export capabilities.",
    image: "Analytics Dashboard",
    tags: ["React", "D3.js", "Node.js", "SQL"],
    liveUrl: "#",
    sourceUrl: "#",
  },
  {
    id: "task-ai",
    title: "TaskAI",
    description:
      "Smart task management app that uses AI to prioritize, categorize, and suggest optimal workflows for your team.",
    image: "Task Manager",
    tags: ["Next.js", "OpenAI", "Prisma", "Tailwind"],
    liveUrl: "#",
    sourceUrl: "#",
  },
  {
    id: "code-snippets",
    title: "CodeSnippets",
    description:
      "A developer tool for organizing, sharing, and discovering code snippets with syntax highlighting and AI-powered search.",
    image: "Code Editor",
    tags: ["React", "Express", "PostgreSQL", "Monaco"],
    liveUrl: "#",
    sourceUrl: "#",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="mb-16">
        <SectionLabel number="03" label="Portfolio" />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Featured Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-muted max-w-xl leading-relaxed"
        >
          A selection of projects that demonstrate full-stack capability and AI
          integration. Each one tells a story of problem-solving and innovation.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
