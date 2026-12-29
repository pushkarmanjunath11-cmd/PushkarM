"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { nav, site } from "@/lib/site";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape to close + move focus into the overlay.
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? "bg-canvas/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1280px] items-center justify-between px-6 py-5 transition-[border-color] duration-500 md:px-10 ${
            scrolled ? "border-b border-line" : "border-b border-transparent"
          }`}
        >
          <a
            href="#top"
            className="font-display text-2xl leading-none tracking-tight text-ink"
            aria-label={`${site.name} — home`}
          >
            {site.name}
            <span className="text-accent">.</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-sweep text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-colors duration-300 hover:bg-accent"
            >
              Let&rsquo;s talk
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="-mr-2 inline-flex items-center justify-center p-2 text-ink md:hidden"
          >
            <Menu size={24} strokeWidth={1.75} />
          </button>
        </div>
      </header>

      {/* Mobile drawer — sibling of header so backdrop-blur doesn't clip it */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={`${site.name} menu`}
            className="fixed inset-0 z-[60] flex flex-col overflow-x-hidden bg-charcoal text-on-dark md:hidden"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
            initial={{ opacity: 0, y: reduce ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-2xl leading-none tracking-tight">
                {site.name}
                <span className="text-accent-soft">.</span>
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="-mr-2 inline-flex items-center justify-center p-2 text-on-dark"
                aria-label="Close menu"
              >
                <X size={24} strokeWidth={1.75} />
              </button>
            </div>

            <nav className="mt-4 flex flex-1 flex-col border-t border-line-dark px-6">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[64px] items-center border-b border-line-dark font-display text-4xl leading-none tracking-tight text-on-dark"
                  initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.06 + i * 0.05,
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="mb-10 mt-8 space-y-4 px-6">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex min-h-[56px] w-full items-center justify-center rounded-full bg-canvas px-6 text-base font-medium text-ink transition-colors hover:bg-accent-soft hover:text-on-dark"
              >
                Let&rsquo;s talk
              </a>
              <a
                href={`mailto:${site.email}`}
                className="block text-sm text-on-dark-soft"
              >
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
