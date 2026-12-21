"use client";

import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-[rgba(255,246,236,0.08)]">
      {/* The hero's ember glow, carried down to the last row of the page. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-48 h-96 opacity-80"
        style={{
          background:
            "radial-gradient(58% 100% at 50% 100%, rgba(255, 138, 61, 0.10) 0%, rgba(0, 0, 0, 0) 72%)",
        }}
      />

      <div className="section-shell relative py-12 sm:py-14">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="font-display text-[15px] uppercase tracking-[0.14em] text-[var(--hero-ink)]">
              {SITE.name}
              <span className="text-[var(--hero-amber)]">.</span>
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-current opacity-20 sm:block" />
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--hero-ink-dim)] sm:block">
              {SITE.role}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE.socials.github}
              data-cursor="link"
              aria-label="GitHub"
              className="hero-pill focus-ring flex h-9 w-9 items-center justify-center rounded-full text-[var(--hero-ink-dim)] transition-colors hover:bg-white/15 hover:text-[var(--hero-ink)]"
            >
              <FaGithub size={15} />
            </a>
            <a
              href={SITE.socials.linkedin}
              data-cursor="link"
              aria-label="LinkedIn"
              className="hero-pill focus-ring flex h-9 w-9 items-center justify-center rounded-full text-[var(--hero-ink-dim)] transition-colors hover:bg-white/15 hover:text-[var(--hero-ink)]"
            >
              <FaLinkedin size={15} />
            </a>
            <a
              href={SITE.socials.twitter}
              data-cursor="link"
              aria-label="Twitter"
              className="hero-pill focus-ring flex h-9 w-9 items-center justify-center rounded-full text-[var(--hero-ink-dim)] transition-colors hover:bg-white/15 hover:text-[var(--hero-ink)]"
            >
              <FaXTwitter size={15} />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              data-cursor="link"
              className="hero-pill focus-ring ml-1 rounded-full px-3.5 py-2 text-[11px] font-medium text-[var(--hero-ink-dim)] transition-colors hover:bg-white/15 hover:text-[var(--hero-ink)]"
            >
              {SITE.email}
            </a>
          </div>

          <a
            href="#home"
            data-cursor="button"
            aria-label="Back to top"
            className="hero-pill focus-ring flex h-10 w-10 items-center justify-center rounded-full text-[var(--hero-ink)] transition-transform hover:-translate-y-1"
          >
            <ArrowUp size={16} />
          </a>
        </div>

        <p className="mt-10 border-t border-[rgba(255,246,236,0.07)] pt-6 text-center text-[11px] text-[var(--hero-ink-dim)]">
          © {new Date().getFullYear()} {SITE.name}. Built with Next.js, React Three Fiber & a lot of coffee.
        </p>
      </div>
    </footer>
  );
}
