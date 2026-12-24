"use client";

import React from "react";
import { motion } from "motion/react";

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface SkillsSectionProps {
  categories?: SkillCategory[];
}

export const DEFAULT_SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend Development",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5/CSS3", "Motion"],
  },
  {
    category: "Backend & Database",
    skills: ["Node.js", "PostgreSQL", "Spring Boot", "REST APIs"],
  },
  {
    category: "Developer Tools & Workflow",
    skills: ["Git & GitHub", "VS Code", "Vercel", "Figma" , "IntelliJ"],
  },
];

export function SkillsSection({ categories = DEFAULT_SKILL_CATEGORIES }: SkillsSectionProps) {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <p className="text-xs font-mono tracking-widest text-purple-400 uppercase">
          CAPABILITIES
        </p>
        <h2 className="mt-2 text-3xl sm:text-5xl font-bold">
          Technical <span className="bg-linear-to-r from-purple-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">Skills</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-gray-400">
          The languages, frameworks, and modern tools I use to build robust digital solutions.
        </p>
      </motion.div>

      {/* Skills Category Grid */}
      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="group relative overflow-hidden rounded-3xl border border-purple-500/25 bg-[#0b0918]/80 p-8 backdrop-blur-xl transition-all duration-300 hover:border-purple-400/50 hover:shadow-[0_0_35px_rgba(168,85,247,0.2)]"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute -top-12 -right-12 h-28 w-28 rounded-full bg-purple-500/15 blur-2xl group-hover:bg-purple-500/25 transition-all" />

            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-500/15 text-sm font-mono font-bold text-purple-300 border border-purple-400/30">
                0{idx + 1}
              </span>
              <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                {cat.category}
              </h3>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-purple-400/20 bg-[#120d24] px-4 py-1.5 text-xs font-mono text-gray-300 backdrop-blur-md transition-all duration-200 hover:border-purple-400/50 hover:bg-purple-500/15 hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
