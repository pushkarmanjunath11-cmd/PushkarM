"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project, type ProjectImage } from "@/lib/site";
import Reveal from "./Reveal";

// Minimal browser-chrome frame around a real site screenshot.
function BrowserFrame({
  image,
  alt,
  priority = false,
}: {
  image: ProjectImage;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-canvas-raised shadow-[0_1px_2px_rgba(17,17,16,0.04),0_12px_40px_-12px_rgba(17,17,16,0.12)]">
      {/* Chrome bar */}
      <div className="flex items-center gap-2 border-b border-line bg-canvas px-4 py-3">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
      </div>
      {/* Screenshot */}
      <div className="relative aspect-[1440/900] w-full overflow-hidden">
        <Image
          src={image.src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          quality={85}
          priority={priority}
          className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}

function ComingSoonFrame() {
  return (
    <div className="flex aspect-[1440/900] w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-line bg-canvas-raised">
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink-faint">
        In design — 2026
      </span>
    </div>
  );
}

function Caption({ project }: { project: Project }) {
  const live = project.status === "live" && project.url;
  return (
    <div>
      <div className="flex items-baseline gap-4">
        <span className="font-display text-xl text-ink-faint">
          {project.index}
        </span>
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-ink-faint">
          {project.discipline}
        </span>
      </div>

      <h3 className="mt-4 font-display text-5xl leading-[0.95] tracking-[-0.01em] text-ink md:text-6xl">
        {project.name}
      </h3>

      <p className="measure mt-5 text-base leading-relaxed text-ink-soft">
        {project.description}
      </p>

      <div className="mt-7">
        {live ? (
          <a
            href={project.url!}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-canvas"
          >
            View Live Website
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            />
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink-faint">
            Coming soon
          </span>
        )}
      </div>
    </div>
  );
}

export default function SelectedWork() {
  const [p1, p2, p3] = projects;

  return (
    <section
      id="work"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-24 md:px-10 md:py-36"
    >
      <Reveal>
        <div className="mb-16 flex items-end justify-between border-b border-line pb-6 md:mb-24">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-ink-faint">
              Selected work
            </span>
            <h2 className="mt-4 font-display text-4xl tracking-[-0.01em] text-ink md:text-5xl">
              A few recent builds.
            </h2>
          </div>
          <span className="hidden text-xs font-medium uppercase tracking-[0.16em] text-ink-faint sm:block">
            2025 — 2026
          </span>
        </div>
      </Reveal>

      {/* Project 01 — large, image-led, caption below-right */}
      <Reveal>
        <a href={p1.url!} target="_blank" rel="noopener noreferrer" className="group block">
          <BrowserFrame image={p1.image!} alt={`${p1.name} website`} priority />
        </a>
        <div className="mt-8 md:mt-10 md:pl-[8.333%]">
          <Caption project={p1} />
        </div>
      </Reveal>

      {/* Project 02 — mirrored: caption left, image right, side by side */}
      <Reveal>
        <div className="mt-28 grid items-center gap-10 md:mt-40 md:grid-cols-12 md:gap-12">
          <div className="md:order-2 md:col-span-7">
            <a
              href={p2.url!}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <BrowserFrame image={p2.image!} alt={`${p2.name} website`} />
            </a>
          </div>
          <div className="md:order-1 md:col-span-5">
            <Caption project={p2} />
          </div>
        </div>
      </Reveal>

      {/* Project 03 — quieter, editorial: caption left, image right */}
      <Reveal>
        <div className="mt-28 grid items-center gap-10 md:mt-40 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <Caption project={p3} />
          </div>
          <div className="md:col-span-7 md:col-start-6">
            {p3.image ? (
              <a
                href={p3.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <BrowserFrame image={p3.image} alt={`${p3.name} website`} />
              </a>
            ) : (
              <ComingSoonFrame />
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
