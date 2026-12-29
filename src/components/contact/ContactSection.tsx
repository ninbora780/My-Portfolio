"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal } from "../ui/Reveal";
import { Sharingan } from "../ui/Sharingan";
import { PortfolioScenery } from "../site/PortfolioScenery";
import { usePrefersReducedMotion } from "../../lib/use-prefers-reduced-motion";
import { ScrollLetters } from "../ui/ScrollLetters";
import { ScrollWords } from "../ui/ScrollWords";

export interface ContactSectionProps {
  email?: string;
  footer?: ReactNode;
}

export function ContactSection({
  email = "ninbora780@gmail.com",
  footer,
}: ContactSectionProps = {}) {
  const [mailOpened, setMailOpened] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const moonOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.5, 0.82, 1],
    [0.2, 0.38, 0.68, 0.38, 0.2]
  );
  const moonScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.04, 0.94]);
  const moonBrightness = useTransform(
    scrollYProgress,
    [0, 0.18, 0.5, 0.82, 1],
    [
      "brightness(0.76) saturate(0.88)",
      "brightness(0.92) saturate(0.96)",
      "brightness(1.2) saturate(1.12)",
      "brightness(0.92) saturate(0.96)",
      "brightness(0.76) saturate(0.88)",
    ]
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const senderEmail = String(data.get("email") ?? "").trim();
    const subject =
      String(data.get("subject") ?? "").trim() || "Project enquiry";
    const message = String(data.get("message") ?? "").trim();

    const body = [
      `Name: ${name}`,
      `Email: ${senderEmail}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setMailOpened(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden pt-24 text-bone sm:pt-32"
    >
      <PortfolioScenery sceneId="contact" />
      <motion.div
        aria-hidden="true"
        style={{
          opacity: reduceMotion ? 0.52 : moonOpacity,
          scale: reduceMotion ? 1 : moonScale,
          filter: reduceMotion ? "brightness(0.92) saturate(0.96)" : moonBrightness,
        }}
        className="pointer-events-none absolute right-[-12%] top-[3%] aspect-square w-[clamp(250px,42vw,560px)] sm:right-[2%] sm:top-[4%]"
      >
        <div className="absolute -inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(210,0,18,0.3),transparent_68%)] blur-md" />
        <div className="absolute inset-0 overflow-hidden rounded-full shadow-[0_0_56px_rgba(205,0,12,0.38)]">
          <Image src="/images/solar-ink-red.webp" alt="" fill unoptimized sizes="(max-width: 640px) 280px, 560px" className="animate-solar-spin object-cover motion-reduce:animate-none" />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.26em] text-crimson">
              <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
              Contact / 04
            </p>
          </Reveal>

          <Reveal delay={0.05} x={22}>
            <div className="mt-5 flex max-w-md items-center gap-4 text-crimson">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-crimson/80 shadow-[0_0_9px_rgba(255,21,21,0.6)]" />
              <Sharingan idPrefix="contact-divider" className="h-9 w-9" spinSeconds={40} glow />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-crimson/80 shadow-[0_0_9px_rgba(255,21,21,0.6)]" />
            </div>
            <h2 id="contact-title" aria-label="Let's build something extraordinary." className="mt-6 text-[clamp(2.4rem,5.4vw,4.6rem)] font-semibold leading-[0.96] tracking-[-0.05em]">
              <ScrollLetters segments={[{ text: "Let's build something " }, { text: "extraordinary", className: "font-serif font-normal italic text-crimson drop-shadow-[0_0_16px_rgba(225,29,46,0.35)]" }, { text: "." }]} />
            </h2>
          </Reveal>

          <Reveal delay={0.1} x={-22}>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ash">
              <ScrollWords segments={[{ text: "Tell me a little about what you need — a website, a product idea, a collaboration, or simply a question. I'll get back to you as soon as I can." }]} />
            </p>
          </Reveal>

          <Reveal delay={0.15} x={22}>
            <a
              href={`mailto:${email}`}
              className="group mt-9 inline-flex flex-col gap-1"
            >
              <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-ash">
                Prefer email?
              </span>
              <span className="border-b border-bone/25 pb-1 text-xl font-medium tracking-tight text-bone transition-colors group-hover:border-crimson group-hover:text-crimson sm:text-2xl">
                {email}
              </span>
            </a>
          </Reveal>

        </div>

        {/* Form */}
        <Reveal className="lg:col-span-7" delay={0.1} y={40} x={28} rotate={0.4}>
          <div className="relative overflow-hidden rounded-[2rem] border border-crimson/25 bg-[linear-gradient(145deg,rgba(17,6,9,0.96),rgba(7,4,6,0.96))] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.55),0_0_60px_-30px_rgba(225,29,46,0.4)] sm:p-9">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(225,29,46,0.14),transparent_70%)]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-ash">
                  Send a message
                </p>
                <span className="font-serif text-lg italic text-crimson">✦</span>
              </div>

              <motion.form onSubmit={handleSubmit} initial={reduceMotion ? false : "hidden"} whileInView={reduceMotion ? undefined : "visible"} viewport={{ once: true, amount: 0.2 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } } }} className="mt-7">
                <div className="grid gap-6 sm:grid-cols-2">
                  <motion.label variants={{ hidden: { opacity: 0, x: -14 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }} className="block">
                    <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-ash">
                      Full name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className="mt-2 w-full border-b border-bone/15 bg-transparent pb-3 text-sm text-bone outline-none transition-colors placeholder:text-bone/30 focus:border-crimson"
                    />
                  </motion.label>

                  <motion.label variants={{ hidden: { opacity: 0, x: 14 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }} className="block">
                    <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-ash">
                      Email address
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="mt-2 w-full border-b border-bone/15 bg-transparent pb-3 text-sm text-bone outline-none transition-colors placeholder:text-bone/30 focus:border-crimson"
                    />
                  </motion.label>
                </div>

                <motion.label variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }} className="mt-6 block">
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-ash">
                    Subject{" "}
                    <span className="normal-case tracking-normal text-bone/35">
                      (optional)
                    </span>
                  </span>
                  <input
                    type="text"
                    name="subject"
                    placeholder="What is this about?"
                    className="mt-2 w-full border-b border-bone/15 bg-transparent pb-3 text-sm text-bone outline-none transition-colors placeholder:text-bone/30 focus:border-crimson"
                  />
                </motion.label>

                <motion.label variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }} className="mt-6 block">
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-ash">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell me a little about the project, timeline and what you have in mind."
                    className="mt-2 w-full resize-none border-b border-bone/15 bg-transparent pb-3 text-sm leading-relaxed text-bone outline-none transition-colors placeholder:text-bone/30 focus:border-crimson"
                  />
                </motion.label>

                <motion.div variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-red-400/50 bg-linear-to-b from-crimson to-[#a40f1d] px-7 py-3.5 text-sm font-medium text-bone shadow-[0_0_24px_-8px_rgba(225,29,46,0.75)] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:from-ember hover:to-crimson hover:shadow-[0_0_32px_-6px_rgba(225,29,46,0.92)] focus-visible:ring-2 focus-visible:ring-crimson/60 focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:translate-y-0 motion-reduce:transition-none"
                  >
                    Send message
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </button>
                  <p
                    className="font-mono text-[12px] leading-relaxed text-ash"
                    aria-live="polite"
                  >
                    {mailOpened
                      ? "Your mail app should open with the message ready to send."
                      : "This opens your email app — no data is stored here."}
                  </p>
                </motion.div>
              </motion.form>
            </div>
          </div>
        </Reveal>
      </div>
      {footer}
    </section>
  );
}

export default ContactSection;
