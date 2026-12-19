"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { SITE } from "@/data/site";

/* ---------------------------------------------------------------------------
   HERO PORTRAIT — single-file swap
   Replace public/MyPhoto.png (keep the same filename) and the hero picks the
   new photo up. No other change needed.

   Requirements for the replacement photo:
     • 800 x 756 px or larger, same 1.06:1 landscape ratio (or any size with
       that ratio — the frame crops to 4:5 around the centre).
     • Head-and-shoulders, subject centred, eyes around 38–42% from the top,
       shoulders running off the bottom edge.
     • Near-black background. The hero blends the photo with
       `mix-blend-mode: screen`, so a pure-black background contributes nothing
       and the frame edge disappears.
     • After replacing the file, regenerate the processed copy the hero
       actually renders: `python3 scripts/prepare-hero-portrait.py`
       (public/MyPhoto.png -> public/hero-portrait.png, needs Pillow). That
       script clamps the studio background to true black with a soft luminance
       ramp; skip it and the photo's rectangular frame shows up as a panel.
--------------------------------------------------------------------------- */
const PORTRAIT = {
  src: "/hero-portrait.png",
  alt: "Sumit Deore, full-stack developer based in Pune",
  width: 800,
  height: 756,
} as const;

/* Hero copy. Alternatives for `headline` are noted in the branch report. */
const HERO_COPY = {
  eyebrow: "Hi, I am",
  name: "Sumit Deore",
  kicker: "Open to full-time roles",
  headline: "Fresher full-stack developer in Pune, available to start now.",
} as const;

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  // With reduced motion the elements start at their final state (`initial:
  // false`) instead of animating in. The target is always supplied so nothing
  // can be left at opacity 0.
  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.85, delay, ease: EASE },
  });

  return (
    <section
      id="home"
      className="hero-stage relative isolate w-full overflow-hidden"
    >
      {/* Warm full-bleed backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-backdrop absolute inset-0" />
        <div className="hero-vignette absolute inset-0" />
        <div className="hero-grain absolute inset-0" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1560px] flex-col px-5 pb-8 pt-[76px] sm:px-10 sm:pb-14 sm:pt-[118px]">
        <motion.p
          {...enter(0.05)}
          className="relative z-10 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--hero-ink-dim)] sm:text-[13px]"
        >
          <span aria-hidden="true" className="h-px w-7 bg-current opacity-40" />
          {HERO_COPY.eyebrow}
        </motion.p>

        {/* The name is one accessible heading; the giant lockup below is the
            same words set as a graphic, so it is hidden from screen readers. */}
        <h1 className="sr-only">
          {HERO_COPY.name} — full-stack developer in Pune
        </h1>

        <motion.div
          {...enter(0.12)}
          aria-hidden="true"
          className="relative z-0 mt-2 w-full select-none sm:mt-3"
        >
          <NameLockup />
        </motion.div>

        {/* Portrait: in flow on phones so it can never cover the buttons,
            pinned behind the name on larger screens. Centred with auto margins
            rather than a translate: a transform here would create a stacking
            context and stop `mix-blend-mode` on the photo from reaching the
            hero backdrop. */}
        <div className="relative mx-auto -mt-[16%] w-[64%] max-w-[280px] sm:absolute sm:bottom-[2%] sm:left-0 sm:right-0 sm:mt-0 sm:w-[42%] sm:max-w-[560px]">
          <div className="hero-portrait relative aspect-[4/5] w-full">
            <Image
              src={PORTRAIT.src}
              alt={PORTRAIT.alt}
              fill
              priority
              sizes="(max-width: 640px) 70vw, 540px"
              className="object-cover object-top"
            />
            <div aria-hidden="true" className="hero-portrait-shade absolute inset-0" />
          </div>
        </div>

        <div className="relative z-10 mt-auto pt-6 sm:max-w-[470px] sm:pt-0">
          <motion.p
            {...enter(0.3)}
            className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--hero-ink-dim)]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--hero-ember)]"
            />
            {HERO_COPY.kicker}
          </motion.p>

          <motion.h2
            {...enter(0.36)}
            className="mt-4 font-accent text-[clamp(1.5rem,2.3vw,2.05rem)] font-semibold leading-[1.15] text-[var(--hero-ink)] text-balance"
          >
            {HERO_COPY.headline}
          </motion.h2>

          <motion.div
            {...enter(0.44)}
            className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4"
          >
            <a
              href="#projects"
              data-cursor="button"
              className="hero-cta focus-ring inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-shadow duration-300 sm:px-6 sm:py-3.5 sm:text-sm"
            >
              View Projects
              <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
            </a>

            <a
              href={`mailto:${SITE.email}`}
              data-cursor="button"
              className="hero-pill focus-ring inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-[var(--hero-ink)] transition-colors duration-300 hover:bg-white/15 sm:px-6 sm:py-3.5 sm:text-sm"
            >
              <Mail size={16} aria-hidden="true" />
              Email Me
            </a>

            <a
              href="/resume"
              data-cursor="link"
              className="focus-ring inline-flex items-center gap-1.5 rounded px-1 py-2.5 text-xs font-semibold sm:py-3.5 sm:text-sm text-[var(--hero-ink-dim)] underline-offset-4 transition-colors hover:text-[var(--hero-ink)] hover:underline"
            >
              Resume
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        {...enter(0.9)}
        className="pointer-events-none absolute bottom-8 right-10 z-10 hidden items-center gap-2 text-[var(--hero-ink-dim)] lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={
            reduce
              ? undefined
              : { repeat: Infinity, duration: 1.8, ease: "easeInOut" }
          }
        >
          <ArrowDown size={14} aria-hidden="true" />
        </motion.span>
      </motion.div>
    </section>
  );
}

/**
 * The name as a graphic lockup.
 *
 * Each line is an SVG whose viewBox is set to the exact width of the text in
 * Anton, so the name fills the container at every viewport and can never clip.
 * `textLength` pins the total advance too, so the fallback font also fits.
 * Anton metrics: cap height 0.8594em, "SUMIT DEORE" 4.8169em, "SUMIT" 2.3032em,
 * "DEORE" 2.2793em.
 */
function NameLockup() {
  return (
    <>
      {/* Desktop / tablet: one line across the full width */}
      <svg
        viewBox="0 0 963.4 175"
        className="hero-name hidden w-full sm:block"
        role="presentation"
        focusable="false"
      >
        <text x="0" y="172" fontSize="200" textLength="963.4" lengthAdjust="spacing">
          SUMIT DEORE
        </text>
      </svg>

      {/* Phones: two stacked lines, same full-bleed feel, nothing clipped */}
      <svg
        viewBox="0 0 1000 782"
        className="hero-name block w-full sm:hidden"
        role="presentation"
        focusable="false"
      >
        <text x="0" y="373" fontSize="434" textLength="1000" lengthAdjust="spacing">
          SUMIT
        </text>
        <text x="0" y="773" fontSize="434" textLength="1000" lengthAdjust="spacing">
          DEORE
        </text>
      </svg>
    </>
  );
}
