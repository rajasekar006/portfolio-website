"use client";

import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

interface Props {
  title: string;
  period: string;
  description: string;
  index: number;
}

export default function ExperienceCard({
  title,
  period,
  description,
  index,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <GlassCard>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <span className="text-sm text-cyan-400/80">{period}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-white/60">{description}</p>
      </GlassCard>
    </motion.div>
  );
}
