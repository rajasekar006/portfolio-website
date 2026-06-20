"use client";

import { motion } from "framer-motion";

interface Props {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
        <span className="ml-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          .
        </span>
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-white/50 sm:text-lg">{subtitle}</p>
      )}
      <div
        className={`mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}
