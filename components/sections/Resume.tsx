"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import { LINKS } from "@/data/links";

export default function Resume() {
  const downloadResume = () => {
    const a = document.createElement("a");
    a.href = LINKS.resume;
    a.download = "resume.pdf";
    a.click();
  };

  return (
    <section id="resume" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionHeading title="Resume" subtitle="My professional background" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="text-center" hover={false}>
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/10 text-3xl">
              📄
            </div>
            <h3 className="text-xl font-semibold text-white">
              Professional Resume
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/50">
              Download or preview my resume to learn more about my education,
              skills, projects, and experience.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                href={LINKS.resume}
                variant="primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Preview Resume
              </Button>
              <Button variant="secondary" onClick={downloadResume}>
                Download Resume
              </Button>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
