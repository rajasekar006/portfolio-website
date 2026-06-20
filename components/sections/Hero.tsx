"use client";

import { motion } from "framer-motion";
import { SITE, LINKS } from "@/data/links";
import Button from "@/components/ui/Button";

export default function Hero() {
  const downloadResume = () => {
    const a = document.createElement("a");
    a.href = LINKS.resume;
    a.download = "resume.pdf";
    a.click();
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-4 pt-24 sm:px-6"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-purple-600/20 blur-[100px]" />
        <div className="absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-cyan-500/15 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-cyan-400/80"
        >
          Portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-7xl"
        >
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            {SITE.name}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-lg text-white/70 sm:text-xl"
        >
          {SITE.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/50"
        >
          Passionate about crafting intelligent systems — from full-stack web apps
          to IoT solutions and blockchain platforms. Always learning, always building.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button href="#resume" variant="primary">
            View Resume
          </Button>
          <Button variant="secondary" onClick={downloadResume}>
            Download Resume
          </Button>
          <Button href="#contact" variant="secondary">
            Contact Me
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
