"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `New enquiry${project ? ` — ${project}` : ""}${name ? ` from ${name}` : ""}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject type: ${project}\n\n${message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const inputBase =
    "w-full border-b border-line-dark bg-transparent py-3 text-lg text-on-dark placeholder:text-on-dark-soft/60 focus:border-accent-soft focus:outline-none transition-colors";

  return (
    <section id="contact" className="scroll-mt-24 bg-charcoal text-on-dark">
      <div className="mx-auto max-w-[1280px] px-6 py-28 md:px-10 md:py-40">
        {/* Oversized serif finale headline */}
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-on-dark-soft">
            Contact
          </span>
          <h2 className="mt-6 font-display text-6xl leading-[0.95] tracking-[-0.015em] text-on-dark sm:text-7xl md:text-[7.5rem]">
            Let&rsquo;s build
            <br />
            something{" "}
            <em className="italic text-accent-soft">worth sharing.</em>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12 md:gap-10">
          {/* Left — direct links */}
          <div className="md:col-span-5">
            <Reveal>
              <p className="measure text-lg leading-relaxed text-on-dark-soft">
                Have a project in mind? Tell me a little about it and I&rsquo;ll
                get back to you. Prefer to talk directly? Reach me on WhatsApp or
                by email.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-12 flex flex-col gap-6">
                <a
                  href={site.whatsapp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-xl font-medium text-on-dark md:text-2xl"
                >
                  <span className="link-sweep-dark">
                    WhatsApp — {site.whatsapp.display}
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-accent-soft transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 text-xl font-medium text-on-dark md:text-2xl"
                >
                  <span className="link-sweep-dark break-all">{site.email}</span>
                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-accent-soft transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right — enquiry form (dark) */}
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.08}>
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1 block text-xs font-medium uppercase tracking-[0.14em] text-on-dark-soft"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={inputBase}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1 block text-xs font-medium uppercase tracking-[0.14em] text-on-dark-soft"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={inputBase}
                  />
                </div>

                <div>
                  <label
                    htmlFor="project"
                    className="mb-1 block text-xs font-medium uppercase tracking-[0.14em] text-on-dark-soft"
                  >
                    Project type
                  </label>
                  <input
                    id="project"
                    type="text"
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    placeholder="New website, redesign, booking…"
                    className={inputBase}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1 block text-xs font-medium uppercase tracking-[0.14em] text-on-dark-soft"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project…"
                    className={`${inputBase} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="group mt-2 inline-flex w-fit items-center gap-3 rounded-full bg-on-dark px-8 py-4 text-base font-medium text-charcoal transition-colors duration-300 hover:bg-accent-soft hover:text-on-dark"
                >
                  Send enquiry
                  <ArrowUpRight
                    size={20}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
