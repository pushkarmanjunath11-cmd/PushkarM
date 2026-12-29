"use client";

import { site } from "@/lib/site";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-line bg-canvas-raised"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-3">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-ink-faint">
              About
            </span>
          </Reveal>

          <div className="md:col-span-9">
            <Reveal>
              <p className="font-display text-3xl leading-[1.12] tracking-[-0.01em] text-ink md:text-[2.75rem] md:leading-[1.1]">
                I&rsquo;m {site.name} — an independent web designer and
                developer. I work <em className="italic text-accent">directly</em>{" "}
                with businesses, <em className="italic text-accent">one project</em>{" "}
                at a time.
              </p>
            </Reveal>

            <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-14">
              <Reveal delay={0.08}>
                <p className="measure text-lg leading-relaxed text-ink-soft">
                  Working independently means you deal with the person actually
                  designing and building your site — no account managers, no
                  handoffs, no diluted vision. I take a project from first
                  conversation to live deployment, and stay close to the details
                  the whole way through.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="measure text-lg leading-relaxed text-ink-soft">
                  I care about craft: typography that reads well, interfaces
                  that feel calm and considered, and code that&rsquo;s fast and
                  built to last. If you want a website that looks like real
                  thought went into it, that&rsquo;s the work I do.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-8 text-sm font-medium text-ink-soft">
                <span>Independent practice</span>
                <span className="text-ink-faint">·</span>
                <span>Design &amp; development</span>
                <span className="text-ink-faint">·</span>
                <span>Available for new projects</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
