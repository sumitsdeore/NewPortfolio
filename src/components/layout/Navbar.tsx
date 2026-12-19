"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { SITE } from "@/data/site";
import { ArrowUpRight, Menu, X } from "lucide-react";

/* First beat of the hero entry: the nav pill settles before anything else.
   Keyframes and the reduced-motion switch-off live in globals.css. */
const ENTER_STYLE = {
  "--enter-delay": "0ms",
  "--enter-y": "12px",
  "--enter-dur": "420ms",
} as CSSProperties;

type NavbarProps = {
  /**
   * "default" — the original dark glass bar, used outside the home page.
   * "hero"    — floating pill bar built for the warm hero: brand left, links as
   *             pills with the current section filled in, amber Resume pill.
   */
  variant?: "default" | "hero";
};

export function Navbar({ variant = "default" }: NavbarProps) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const isHero = variant === "hero";

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 120);
    setScrolled(latest > 20);
  });

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [open]);

  // Highlights the section currently in view (hero variant only).
  useEffect(() => {
    if (!isHero) return;
    const sections = SITE.nav
      .map((item) => document.getElementById(item.href.replace("#", "")))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.75] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHero]);

  return (
    <motion.header
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-[80] flex justify-center px-4"
    >
      <nav
        style={ENTER_STYLE}
        className={
          isHero
            ? `enter-rise hero-nav flex w-full max-w-[1560px] items-center justify-between gap-2 rounded-2xl py-2.5 pl-5 pr-2.5 transition-shadow ${
                scrolled
                  ? "shadow-[0_16px_50px_-20px_rgba(0,0,0,0.9)]"
                  : "shadow-[0_10px_40px_-24px_rgba(0,0,0,0.8)]"
              }`
            : `enter-rise glass flex w-full max-w-4xl items-center justify-between rounded-full px-5 py-3 transition-shadow ${
                scrolled ? "shadow-[0_8px_40px_-12px_rgba(255,0,127,0.35)]" : ""
              }`
        }
      >
        <a
          href="#home"
          data-cursor="link"
          className="flex items-center gap-2.5 rounded focus-ring"
        >
          <span
            className={
              isHero
                ? "hero-name text-[13px] uppercase tracking-[0.14em] text-[var(--hero-ink)]"
                : "font-display text-sm font-semibold tracking-tight text-white"
            }
          >
            {SITE.name}
            {!isHero && <span className="text-blue">.</span>}
          </span>
          {isHero ? (
            <span
              className="hidden whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--hero-ink-dim)] xl:block"
            >
              <span aria-hidden="true" className="mr-2 opacity-40">
                //
              </span>
              {SITE.role}
            </span>
          ) : (
            <>
              <span
                aria-hidden="true"
                className="hidden h-3 w-px bg-current opacity-20 md:block"
              />
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-muted md:block">
                {SITE.role}
              </span>
            </>
          )}
        </a>

        <ul className={isHero ? "hidden items-center gap-1 md:flex" : "hidden items-center gap-7 md:flex"}>
          {SITE.nav.map((item) => {
            const isActive = isHero && active === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  data-cursor="link"
                  aria-current={isActive ? "true" : undefined}
                  className={
                    isHero
                      ? `focus-ring block rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                          isActive
                            ? "hero-pill-active"
                            : "text-[var(--hero-ink-dim)] hover:bg-white/10 hover:text-[var(--hero-ink)]"
                        }`
                      : "group relative text-sm text-muted transition-colors hover:text-white focus-ring rounded"
                  }
                >
                  {item.label}
                  {!isHero && (
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-blue to-cyan transition-all duration-300 group-hover:w-full" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {isHero ? (
          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="/resume"
              data-cursor="button"
              className="hero-outline-amber focus-ring inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors"
            >
              Resume
              <ArrowUpRight size={13} strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <span className="hero-pill inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--hero-ink)]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--hero-amber)]"
              />
              Available for work
            </span>
          </div>
        ) : (
          <Link
            href="/resume"
            data-cursor="button"
            className="hidden rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-transform hover:scale-105 md:block focus-ring"
          >
            Resume
          </Link>
        )}

        <button
          aria-label="Toggle menu"
          data-cursor="button"
          onClick={() => setOpen((v) => !v)}
          className="text-white md:hidden focus-ring rounded"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass absolute top-20 w-[92%] max-w-4xl rounded-3xl p-6 md:hidden"
        >
          <div className="mb-5 border-b border-white/10 pb-4">
            <p className="font-display text-sm text-white">{SITE.name}</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
              {SITE.role}
            </p>
          </div>
          <ul className="flex flex-col gap-4">
            {SITE.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-lg text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/resume"
                onClick={() => setOpen(false)}
                className="text-lg text-white"
              >
                Resume
              </Link>
            </li>
            <li className="flex items-center gap-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--hero-ink-dim)]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--hero-amber)]"
              />
              Available for work
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
