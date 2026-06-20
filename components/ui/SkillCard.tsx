"use client";

import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

interface Props {
  title: string;
  skills: string[];
  index: number;
}

export default function SkillCard({ title, skills, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <GlassCard className="h-full">
        <h3 className="mb-4 text-lg font-semibold text-white">
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            {title}
          </span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-purple-400/30 hover:text-white"
            >
              {skill}
            </span>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
