"use client";

import React from "react";
import Image from "next/image";
import { Reveal } from "../ui/Reveal";
import { Sharingan } from "../ui/Sharingan";
import { PortfolioScenery } from "../site/PortfolioScenery";

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface SkillsSectionProps {
  categories?: SkillCategory[];
}

export const DEFAULT_SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    category: "Development Tools",
    skills: ["Redux", "Hook Form", "Zod", "Figma", "Postman", "Git"],
  },
  {
    category: "Backend & Data",
    skills: ["GitHub", "C++", "Java", "Spring Boot", "PostgreSQL", "DBeaver"],
  },
];

interface Skill {
  name: string;
  description: string;
  icon?: string;
}

const SKILL_DETAILS: Record<string, Omit<Skill, "name">> = {
  HTML: { description: "Build the structure of web pages.", icon: "html" },
  CSS: { description: "Style and design beautiful interfaces.", icon: "css" },
  JavaScript: { description: "Add interactivity to the web.", icon: "javascript" },
  TypeScript: { description: "Scale JavaScript with types.", icon: "typescript" },
  React: { description: "Build modern UI components.", icon: "react" },
  "Next.js": { description: "The React framework for production.", icon: "nextjs" },
  Redux: { description: "Manage global state easily.", icon: "redux" },
  "Hook Form": { description: "Handle forms with ease.", icon: "hook-form" },
  Zod: { description: "Validate data with type safety.", icon: "zod" },
  Figma: { description: "Design and prototype UI/UX.", icon: "figma" },
  Postman: { description: "Test and explore APIs.", icon: "postman" },
  Git: { description: "Track changes in your code.", icon: "git" },
  GitHub: { description: "Collaborate and host projects.", icon: "github" },
  "C++": { description: "High-performance programming.", icon: "cpp" },
  Java: { description: "Build powerful applications.", icon: "java" },
  "Spring Boot": { description: "Develop scalable backend services.", icon: "spring-boot" },
  PostgreSQL: { description: "Manage relational databases.", icon: "postgresql" },
  DBeaver: { description: "Manage databases with ease.", icon: "dbeaver" },
  "HTML5 / CSS3": { description: "Structure and style for the web.", icon: "html" },
  "Tailwind CSS": { description: "Style reusable interfaces.", icon: "css" },
  Motion: { description: "Add motion to interfaces.", icon: "react" },
  "REST APIs": { description: "Connect apps and services.", icon: "postman" },
  "Git & GitHub": { description: "Track and share code.", icon: "github" },
  "VS Code": { description: "Write and debug code.", icon: "typescript" },
  IntelliJ: { description: "An IDE for development.", icon: "java" },
  Vercel: { description: "Deploy web experiences.", icon: "nextjs" },
};

const SKILL_GLOW: Record<string, string> = {
  HTML: "#e34f26",
  CSS: "#1572b6",
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  React: "#61dafb",
  "Next.js": "#ffffff",
  Redux: "#764abc",
  "Hook Form": "#ec5990",
  Zod: "#3e67b1",
  Figma: "#a259ff",
  Postman: "#ff6c37",
  Git: "#f05032",
  GitHub: "#ffffff",
  "C++": "#00599c",
  Java: "#ed8b00",
  "Spring Boot": "#6db33f",
  PostgreSQL: "#4169e1",
  DBeaver: "#795548",
};

export function SkillsSection({ categories = DEFAULT_SKILL_CATEGORIES }: SkillsSectionProps = {}) {
  const skills = categories.flatMap((category) =>
    category.skills.map((name) => ({
      name,
      ...(SKILL_DETAILS[name] ?? { description: "Used in my development workflow." }),
    })),
  );

  return (
    <section id="skills" className="relative isolate overflow-hidden py-20 text-white sm:py-24">
      <PortfolioScenery sceneId="skills" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal duration={0.72} scale={0.985} className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-5 text-crimson">
            <span className="h-px w-[clamp(48px,14vw,170px)] bg-gradient-to-r from-transparent to-crimson shadow-[0_0_8px_rgba(229,9,37,0.8)]" />
            <span aria-hidden="true" className="h-7 w-7">✧</span>
            <span className="h-px w-[clamp(48px,14vw,170px)] bg-gradient-to-l from-transparent to-crimson shadow-[0_0_8px_rgba(229,9,37,0.8)]" />
          </div>
          <h2 className="mt-3 font-serif text-[clamp(3.7rem,9vw,7rem)] italic leading-[0.95] tracking-[-0.035em] text-white sm:mt-4">
            My <span className="font-semibold text-[#e50925]" style={{ fontFamily: "cursive" }}>Skills</span>
          </h2>
          <p className="mt-4 font-serif text-[clamp(1.1rem,2.6vw,1.75rem)] italic text-white/85">
            Technologies and tools I work with
          </p>
          <div className="mx-auto mt-6 flex max-w-3xl items-center gap-3 sm:mt-8">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#e50925] to-[#e50925] shadow-[0_0_8px_rgba(229,9,37,0.75)]" />
            <Sharingan idPrefix="skills-divider" className="h-11 w-11" spinSeconds={32} glow={false} />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#e50925] to-[#e50925] shadow-[0_0_8px_rgba(229,9,37,0.75)]" />
          </div>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            I&apos;m constantly learning and improving my skills
            <br className="hidden sm:block" /> to build better, faster, and more creative solutions.
          </p>
        </Reveal>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:grid-cols-12 lg:gap-5">
          {skills.map((skill, index) => (
            <Reveal key={skill.name} delay={0.035 * (index % 6)} duration={0.72} scale={0.985} className="lg:col-span-2">
              <article
                tabIndex={0}
                className="group relative isolate flex aspect-square min-h-48 flex-col items-center justify-center overflow-hidden bg-[linear-gradient(145deg,rgba(22,6,10,0.94),rgba(3,3,4,0.97))] px-3 py-4 text-center shadow-[0_6px_24px_rgba(0,0,0,0.42)] [clip-path:polygon(12px_0,calc(100%_-_12px)_0,100%_12px,100%_calc(100%_-_12px),calc(100%_-_12px)_100%,12px_100%,0_calc(100%_-_12px),0_12px)] transition-[transform,box-shadow] duration-[400ms] ease-out hover:scale-[1.05] hover:shadow-[0_12px_35px_rgba(0,0,0,0.5),0_0_24px_rgba(229,9,37,0.2)] focus-visible:scale-[1.05] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson focus-visible:shadow-[0_12px_35px_rgba(0,0,0,0.5),0_0_24px_rgba(229,9,37,0.2)] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:focus:scale-100"
              >
                <svg viewBox="0 0 180 180" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-55 drop-shadow-[0_0_4px_rgba(229,9,37,0.38)] transition-[opacity,filter] duration-[400ms] group-hover:opacity-100 group-hover:drop-shadow-[0_0_12px_rgba(229,9,37,0.8)] group-focus:opacity-100 group-focus:drop-shadow-[0_0_12px_rgba(229,9,37,0.8)] motion-reduce:transition-none" aria-hidden="true">
                  <path d="M12 1H168L179 12V168L168 179H12L1 168V12Z" fill="none" stroke="#e50925" strokeWidth="1.6" />
                  <path d="M12 1H38M1 12V36M142 1H168L179 12V36M179 144V168L168 179H142M38 179H12L1 168V144" fill="none" stroke="#ff5967" strokeWidth="2.1" />
                </svg>
                <span aria-hidden="true" className="pointer-events-none absolute inset-2 border border-white/[0.035] [clip-path:polygon(10px_0,calc(100%_-_10px)_0,100%_10px,100%_calc(100%_-_10px),calc(100%_-_10px)_100%,10px_100%,0_calc(100%_-_10px),0_10px)]" />
                {skill.icon ? (
                  <span className="relative mb-2 flex h-14 w-14 items-center justify-center sm:mb-3 sm:h-[62px] sm:w-[62px]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2 rounded-full opacity-0 blur-lg transition-opacity duration-[400ms] group-hover:opacity-80 group-focus:opacity-80 motion-reduce:transition-none"
                      style={{
                        background: skill.name === "Figma"
                          ? "conic-gradient(from 20deg, #0acf83, #1abcfe, #a259ff, #f24e1e, #ff7262, #0acf83)"
                          : `radial-gradient(circle, ${SKILL_GLOW[skill.name] ?? "#ff1515"} 0%, transparent 72%)`,
                      }}
                    />
                    <Image
                      src={`/images/skill-icons/${skill.icon}.webp`}
                      alt=""
                      width={72}
                      height={72}
                      unoptimized
                      sizes="72px"
                      className="relative z-10 h-14 w-14 object-contain grayscale brightness-[0.62] saturate-[0.55] transition-[filter,transform] duration-[450ms] ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100 group-hover:saturate-100 group-focus:scale-105 group-focus:grayscale-0 group-focus:brightness-100 group-focus:saturate-100 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus:scale-100 sm:h-[62px] sm:w-[62px]"
                    />
                  </span>
                ) : (
                  <span aria-hidden="true" className="relative mb-2 flex h-14 w-14 items-center justify-center rounded-xl border border-crimson/35 text-xl font-bold text-bone sm:mb-3 sm:h-[62px] sm:w-[62px]">{skill.name.slice(0, 2).toUpperCase()}</span>
                )}
                <h3 className="relative text-[17px] font-semibold tracking-tight text-white/80 transition-colors duration-[400ms] group-hover:text-white group-focus:text-white motion-reduce:transition-none sm:text-base">{skill.name}</h3>
                <p className="relative mt-1.5 max-w-[13rem] text-[14px] leading-snug text-white/60 transition-colors duration-[400ms] group-hover:text-white/90 group-focus:text-white/90 motion-reduce:transition-none sm:mt-2 sm:text-xs">{skill.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
