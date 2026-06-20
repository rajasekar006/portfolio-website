"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ExperienceCard from "@/components/ui/ExperienceCard";
import GlassCard from "@/components/ui/GlassCard";
import { ABOUT_TEXT, EXPERIENCES, SKILL_HIGHLIGHTS } from "@/data/about";

export default function About() {
  return (
    <section id="about" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="About Me" />

        <p className="mx-auto mb-12 max-w-3xl text-center text-base leading-relaxed text-white/60 sm:text-lg">
          {ABOUT_TEXT}
        </p>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-white">Experience</h3>
            {EXPERIENCES.map((exp, i) => (
              <ExperienceCard key={exp.title} {...exp} index={i} />
            ))}
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Skill Highlights
            </h3>
            <GlassCard>
              <ul className="grid gap-3 sm:grid-cols-2">
                {SKILL_HIGHLIGHTS.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-sm text-white/70"
                  >
                    <span className="text-cyan-400">▸</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
