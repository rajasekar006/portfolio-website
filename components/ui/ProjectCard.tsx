"use client";

import { motion } from "framer-motion";
import { LINKS } from "@/data/links";
import type { Project } from "@/data/projects";
import Button from "./Button";
import GlassCard from "./GlassCard";

interface Props {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: Props) {
  const links = LINKS.projects[project.id];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
    >
      <GlassCard className="flex h-full flex-col overflow-hidden p-0">
        <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-purple-900/30 to-cyan-900/20">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-16 w-16 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="flex h-full items-center justify-center text-2xl text-white/30">
                ◈
              </div>
            </div>
          </div>
          <span className="absolute left-3 top-3 rounded-lg bg-black/50 px-2.5 py-1 text-xs font-medium text-cyan-400 backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold text-white">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md bg-purple-500/10 px-2 py-0.5 text-xs text-purple-300"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-5 flex gap-3">
            <Button
              href={links.demo || "#"}
              variant="primary"
              className="flex-1 text-xs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </Button>
            <Button
              href={links.github || "#"}
              variant="secondary"
              className="flex-1 text-xs"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Button>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
