"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/app/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{
        y: -10,
        rotateX: 2,
        rotateY: -2,
        transition: { duration: 0.3 },
      }}
      className="glass rounded-2xl overflow-hidden transition-all duration-500 hover:border-primary/20 hover:shadow-[0_30px_60px_rgba(0,0,0,0.4),0_0_40px_rgba(6,182,212,0.1)] cursor-pointer group"
      style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
    >
      <div className="h-52 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
        <div className="font-mono text-primary text-sm border border-dashed border-primary/50 px-6 py-3 rounded-lg opacity-50 z-20 group-hover:opacity-80 transition-opacity">
          {project.image}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
        <p className="text-muted text-sm leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-white/5 border border-border rounded-full text-xs font-mono text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={14} />
              Source Code
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
