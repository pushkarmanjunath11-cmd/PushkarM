"use client";

import { useState } from "react";
import { services } from "@/lib/site";
import Reveal from "./Reveal";

export default function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-line bg-canvas-raised"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-36">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-ink-faint md:col-span-3">
              Services
            </span>
            <h2 className="font-display text-4xl leading-[1.02] tracking-[-0.01em] text-ink md:col-span-9 md:text-5xl">
              Four ways I help
              <br className="hidden md:block" /> businesses{" "}
              <em className="italic text-accent">show up well.</em>
            </h2>
          </div>
        </Reveal>

        <ul className="mt-16 border-t border-line md:mt-24">
          {services.map((s, i) => {
            const isActive = active === i;
            return (
              <li
                key={s.index}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className="border-b border-line"
              >
                <Reveal delay={i * 0.04}>
                  <div className="group grid grid-cols-1 items-baseline gap-x-6 gap-y-3 py-9 md:grid-cols-12 md:py-12">
                    <span className="font-display text-base text-ink-faint md:col-span-1">
                      {s.index}
                    </span>

                    <h3
                      className="font-display text-3xl leading-[1.0] tracking-[-0.01em] transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:col-span-6 md:text-[2.75rem] md:group-hover:translate-x-2"
                      style={{ color: isActive ? "var(--accent)" : "var(--ink)" }}
                    >
                      {s.title}
                    </h3>

                    <div className="md:col-span-5">
                      <p className="text-base font-medium text-ink-soft">
                        {s.descriptor}
                      </p>
                      {/* Expanded body — revealed on hover (desktop), always shown on mobile */}
                      <div
                        className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:mt-0"
                        style={{
                          gridTemplateRows: isActive ? "1fr" : "0fr",
                        }}
                      >
                        <p className="overflow-hidden text-sm leading-relaxed text-ink-faint md:pt-3">
                          {s.body}
                        </p>
                      </div>
                      {/* Mobile: body always visible (no hover) */}
                      <p className="mt-3 text-sm leading-relaxed text-ink-faint md:hidden">
                        {s.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
