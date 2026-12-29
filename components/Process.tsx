"use client";

import Reveal from "./Reveal";

const steps = [
  {
    no: "01",
    title: "Discovery",
    body: "We start with your business, your goals and your customers. I learn what the site needs to do and what success actually looks like for you.",
  },
  {
    no: "02",
    title: "Design",
    body: "I translate that into a clear visual direction — typography, structure and tone — refined together until it feels right.",
  },
  {
    no: "03",
    title: "Development",
    body: "I build the approved design as a fast, responsive site with clean, maintainable code and the integrations your business needs.",
  },
  {
    no: "04",
    title: "Launch",
    body: "Checked across devices, shipped to production and handed over running cleanly — a site that's ready to work for you from day one.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 md:px-10 md:py-36"
    >
      <Reveal>
        <div className="flex items-end justify-between border-b border-line pb-6">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-ink-faint">
              Process
            </span>
            <h2 className="mt-4 font-display text-4xl tracking-[-0.01em] text-ink md:text-5xl">
              From first call to live.
            </h2>
          </div>
          <span className="hidden text-xs font-medium uppercase tracking-[0.16em] text-ink-faint sm:block">
            Four steps
          </span>
        </div>
      </Reveal>

      {/* Horizontal stepped rhythm — large serif numerals with a connecting hairline */}
      <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-4 lg:gap-y-0">
        {steps.map((step, i) => (
          <Reveal key={step.no} delay={i * 0.08}>
            <div className="group relative lg:pr-6">
              {/* Connecting hairline + node */}
              <div className="flex items-center gap-4 lg:block">
                <span className="font-display text-6xl leading-none text-ink md:text-7xl">
                  {step.no}
                </span>
                <span className="hidden h-px flex-1 bg-line lg:mt-6 lg:block lg:w-full" />
              </div>

              <h3 className="mt-5 font-display text-2xl tracking-[-0.01em] text-ink md:mt-7">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {step.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
