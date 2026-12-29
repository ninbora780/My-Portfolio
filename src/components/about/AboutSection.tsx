"use client";

import { Reveal } from "../ui/Reveal";
import { Magnetic } from "../ui/Magnetic";
import { Sharingan } from "../ui/Sharingan";
import { ProfileTransform } from "../home/ProfileTransform";
import { PersonalJourney } from "./PersonalJourney";
import { ScrollLetters } from "../ui/ScrollLetters";
import { ScrollWords } from "../ui/ScrollWords";

export interface AboutSectionProps {
  photoUrl?: string;
  hoverPhotoUrl?: string;
}

const PERSONAL_DETAILS: { label: string; value: string; href?: string }[] = [
  { label: "Name", value: "Nin Bora" },
  { label: "Based in", value: "Phnom Penh, Cambodia" },
  {
    label: "Email",
    value: "ninbora780@gmail.com",
    href: "mailto:ninbora780@gmail.com",
  },
  { label: "Focus", value: "Full-stack web development" },
  { label: "Education", value: "2nd-year student at ISTAD" },
  { label: "Languages", value: "Khmer, English" },
];

const ABOUT_HEADING_CLASS =
  "font-serif text-2xl italic leading-tight text-bone sm:text-[1.75rem]";

const ABOUT_BODY_CLASS =
  "text-[17px] leading-[1.75] text-bone/80 sm:text-base";

export function AboutSection({
  photoUrl = "/images/profile.jpg",
  hoverPhotoUrl = "/images/itachi-hover.jpg",
}: AboutSectionProps = {}) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden border-y border-crimson/15 pb-0 pt-24 text-bone [clip-path:inset(0)] sm:pt-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(220,20,60,0.13),transparent_55%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.1),transparent_68%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-1/4 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(220,20,60,0.08),transparent_68%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto mb-12 max-w-5xl text-center sm:mb-16">
          <Reveal x={-18}>
            <h2 id="about-title" aria-label="About Me" className="text-[clamp(3.5rem,9vw,7rem)] font-bold uppercase leading-[0.84] tracking-[-0.055em] text-bone">
              <ScrollLetters segments={[{ text: "About " }, { text: "Me", className: "font-serif font-normal italic tracking-[-0.025em] text-crimson drop-shadow-[0_0_16px_rgba(225,29,46,0.35)]" }]} />
            </h2>
          </Reveal>
          <Reveal x={-18} delay={0.18}>
            <div className="mx-auto mt-7 flex max-w-xl items-center justify-center gap-4 text-crimson sm:mt-9">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-crimson shadow-[0_0_10px_rgba(225,29,46,0.7)]" />
            <Sharingan idPrefix="about-hero" className="h-10 w-10 sm:h-12 sm:w-12" spinSeconds={38} glow />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-crimson shadow-[0_0_10px_rgba(225,29,46,0.7)]" />
            </div>
          </Reveal>
        </Reveal>

        <div className="relative grid items-start gap-10 lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] lg:gap-14 xl:grid-cols-[minmax(0,520px)_minmax(0,1fr)] xl:gap-16">
          <Reveal x={-34} y={28}>
            <ProfileTransform
              baseSrc={photoUrl}
              transformedSrc={hoverPhotoUrl}
              idPrefix="about-profile"
              cinematic
              perchedRaven
              maxWidthClassName="max-w-[520px]"
              className="[transform:translateZ(0)]"
            />
          </Reveal>

          <Reveal x={34} y={28}>
            <div className="min-w-0 py-1 lg:py-2">
              <div className="space-y-8 sm:space-y-10">
                <div>
                  <h3 className={ABOUT_HEADING_CLASS}>Who Am I</h3>
                  <p className={`mt-3 max-w-2xl ${ABOUT_BODY_CLASS}`}>
                    <ScrollWords segments={[{ text: "I'm a full-stack web developer based in Phnom Penh, and I enjoy turning ideas into fast, clean and useful products. I work across the whole stack, from designing the database and building reliable backend logic to shaping the pixels people see and click." }]} />
                  </p>
                </div>

                <div>
                  <h3 className={ABOUT_HEADING_CLASS}>How I Work</h3>
                  <p className={`mt-3 max-w-2xl ${ABOUT_BODY_CLASS}`}>
                    <ScrollWords segments={[{ text: "I care about readable code, solid back ends built with Java and Spring, and interfaces built with React, Next.js and Tailwind that feel simple to use. I use Git and other tools to collaborate smoothly with my team. Small details matter to me." }]} />
                  </p>
                </div>

                <div>
                  <h3 className={ABOUT_HEADING_CLASS}>Personal Details</h3>
                  <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    {PERSONAL_DETAILS.map((detail) => (
                      <div key={detail.label} className="min-w-0">
                        <dt className="font-mono text-[13px] uppercase tracking-[0.2em] text-crimson/80">{detail.label}</dt>
                        <dd className="mt-1 text-[17px] font-medium leading-6 text-bone sm:text-base">
                          {detail.href ? (
                            <a
                              href={detail.href}
                              className="rounded-sm underline decoration-crimson/40 underline-offset-4 transition-colors duration-300 hover:text-white hover:decoration-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void motion-reduce:transition-none"
                            >
                              {detail.value}
                            </a>
                          ) : (
                            detail.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3 sm:mt-10">
                <Magnetic>
                  <a href="#about-journey" className="group relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full border border-red-400/60 bg-[#120406] px-6 py-3.5 text-sm font-medium text-white shadow-[0_0_28px_-6px_rgba(225,29,46,0.55),inset_0_0_20px_rgba(225,29,46,0.18)] outline-none transition-all duration-300 hover:border-red-400 hover:bg-red-600 hover:shadow-[0_0_38px_-4px_rgba(225,29,46,0.8)] focus-visible:ring-2 focus-visible:ring-red-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void motion-reduce:transition-none">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                    <span className="relative">Explore my journey</span>
                    <span aria-hidden="true" className="relative transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </a>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <a href="#contact" className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-bone/20 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-bone/85 outline-none transition-all duration-300 hover:border-red-400/60 hover:bg-red-500/10 hover:text-white focus-visible:ring-2 focus-visible:ring-red-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-void motion-reduce:transition-none">
                    Get in touch
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </Reveal>
        </div>

        <PersonalJourney />
      </div>
    </section>
  );
}

export default AboutSection;
