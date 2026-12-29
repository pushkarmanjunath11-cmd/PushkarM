"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { site } from "@/lib/site";

export default function Hero() {
  const reduce = useReducedMotion();

  // Masked line-reveal — transform-only, performant.
  const Line = ({
    children,
    delay,
    className = "",
  }: {
    children: React.ReactNode;
    delay: number;
    className?: string;
  }) => (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        className={`block ${className}`}
        initial={reduce ? { opacity: 0 } : { y: "110%" }}
        animate={reduce ? { opacity: 1 } : { y: "0%" }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-screen max-w-[1280px] flex-col justify-center px-6 pb-16 pt-32 md:px-10 md:pb-24 md:pt-40"
    >
      <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-6">
        {/* Thin meta column */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col gap-4 md:col-span-3 md:pt-4"
        >
          <span className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-ink-faint">
            <span className="h-px w-8 bg-ink-faint" />
            {site.name}
          </span>
          <p className="max-w-[16rem] text-sm leading-relaxed text-ink-soft">
            Independent web designer &amp; developer, building modern websites
            for businesses.
          </p>
          <span className="mt-1 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-faint">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
            Available for projects
          </span>
        </motion.div>

        {/* Display headline — serif with italic accent */}
        <div className="md:col-span-9">
          <h1
            className="font-display leading-[0.92] text-ink"
            style={{ fontSize: "var(--text-display)" }}
          >
            <Line delay={0.15}>Design &amp; build</Line>
            <Line delay={0.27}>for businesses</Line>
            <Line delay={0.39} className="text-ink-soft">
              that want to{" "}
              <em className="italic text-accent">stand out.</em>
            </Line>
          </h1>
        </div>
      </div>

      {/* Lower band — description + dual CTAs */}
      <div className="mt-16 grid gap-10 border-t border-line pt-10 md:mt-24 md:grid-cols-12 md:gap-6">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="measure text-lg leading-relaxed text-ink-soft md:col-span-6 md:col-start-4 md:text-xl"
        >
          I&rsquo;m {site.name} — I design and develop premium, responsive
          websites that look considered, load fast, and turn visitors into
          enquiries.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72 }}
          className="flex flex-wrap items-center gap-4 md:col-span-3 md:col-start-10 md:flex-col md:items-stretch"
        >
          <a
            href="#work"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-medium text-canvas transition-colors duration-300 hover:bg-accent"
          >
            View My Work
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-line px-7 py-4 text-sm font-medium text-ink transition-colors duration-300 hover:border-ink"
          >
            Let&rsquo;s Talk
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="pointer-events-none absolute bottom-8 left-6 hidden items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ink-faint md:left-10 md:flex"
      >
        <motion.span
          animate={reduce ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex"
        >
          <ArrowDown size={15} />
        </motion.span>
        Scroll
      </motion.div>
    </section>
  );
}
