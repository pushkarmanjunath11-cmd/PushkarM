import { site, nav } from "@/lib/site";

const YEAR = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-line-dark bg-charcoal text-on-dark">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6 py-14 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <a
            href="#top"
            className="font-display text-2xl leading-none tracking-tight text-on-dark"
          >
            {site.name}
            <span className="text-accent-soft">.</span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-on-dark-soft">
            {site.role}. {site.positioning}
          </p>
        </div>

        <div className="flex flex-col gap-6 md:items-end">
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-sweep-dark text-sm font-medium text-on-dark-soft transition-colors hover:text-on-dark"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <p className="text-xs text-on-dark-soft/70">
            © {YEAR} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
