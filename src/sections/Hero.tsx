"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { SITE } from "@/data/site";

/* ---------------------------------------------------------------------------
   HERO PORTRAIT — cut from the reference mockup
   public/hero-portrait.png is his studio portrait (dark shirt, warm rim light)
   cut out of the mockup by `python3 scripts/cut-portrait-from-mockup.py <mockup>`.
   The older route — replace public/MyPhoto.png, then run
   `python3 scripts/prepare-hero-portrait.py` — still works if he ever supplies a
   new photo.

   Requirements for the replacement photo:
     • 800 x 756 px or larger, same 1.06:1 landscape ratio (or any size with
       that ratio — the frame crops to 10:11 around the centre).
     • Head-and-shoulders, subject centred, eyes around 38–42% from the top,
       shoulders running off the bottom edge.
     • Any plain background: the script runs a segmentation model (rembg,
       isnet-general-use) and writes a real alpha cut-out, so the backdrop is
       removed rather than blended away. No blend mode is used, which is what
       keeps the giant name fully behind him.
     • The script needs `pip install rembg onnxruntime pillow numpy`; the model
       downloads once. Its output, public/hero-portrait.png, is committed, so
       the site builds without Python.
--------------------------------------------------------------------------- */
const PORTRAIT = {
  src: "/hero-portrait.png",
  alt: "Sumit Deore, Full-Stack Developer based in Pune",
  width: 1600,
  height: 1357,
} as const;

/* Hero copy. */
const HERO_COPY = {
  eyebrow: "Hi, I am",
  name: "Sumit Deore",
  kicker: "Open to full-time roles",
  headline: "Fresher full-stack developer in Pune, available to start now.",
  subline:
    "Building high-performance, scalable web applications with modern tech stacks.",
  location: "Pune, India",
  coords: "18°31' N 73°51' E",
} as const;

/* Entry choreography. Delays are in ms and run in reading order: the nav pill
   settles first (Navbar), then the eyebrow, the giant name, the portrait
   rising into place, then the copy block and the buttons. The last element
   starts at 520ms and runs for 420ms, so the whole pass lands inside ~0.95s.
   The keyframes and the reduced-motion switch-off live in globals.css under
   "Hero entry choreography". It is CSS, not JS, so it runs on first paint with
   no hydration wait, and there is nothing to flash. */
const ENTER = {
  eyebrow: { delay: 70, y: 10 },
  name: { delay: 110, y: 14, dur: 560 },
  portrait: { delay: 190, y: 26, dur: 620 },
  kicker: { delay: 300, y: 14 },
  headline: { delay: 350, y: 16 },
  subline: { delay: 400, y: 14 },
  actions: { delay: 450, y: 14 },
  rail: { delay: 520, y: 12 },
} as const;

type EnterStep = keyof typeof ENTER;

function enterStyle(step: EnterStep): CSSProperties {
  const s = ENTER[step] as { delay: number; y: number; dur?: number };
  const style: Record<string, string> = {
    "--enter-delay": `${s.delay}ms`,
    "--enter-y": `${s.y}px`,
  };
  if (s.dur) style["--enter-dur"] = `${s.dur}ms`;
  return style as CSSProperties;
}

export function Hero() {

  return (
    <section
      id="home"
      className="hero-stage relative isolate w-full overflow-hidden"
    >
      {/* Warm full-bleed backdrop, thin grid, vignette */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-backdrop absolute inset-0" />
        <div className="hero-grid absolute inset-0" />
        <div className="hero-vignette absolute inset-0" />
        <div className="hero-grain absolute inset-0" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1560px] flex-col px-5 pb-6 pt-[72px] sm:px-10 sm:pb-8 sm:pt-[148px]">
        <p
          style={enterStyle("eyebrow")}
          className="enter-rise relative z-20 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[var(--hero-ink-dim)] sm:text-[11px]"
        >
          <span aria-hidden="true" className="h-px w-7 bg-current opacity-50" />
          {HERO_COPY.eyebrow}
        </p>

        {/* The name is one accessible heading; the giant lockup below is the
            same words set as a graphic, so it is hidden from screen readers. */}
        <h1 className="sr-only">{HERO_COPY.name} — Full-Stack Developer in Pune</h1>

        <div
          aria-hidden="true"
          style={enterStyle("name")}
          className="enter-name relative z-0 mt-2 w-full select-none sm:mt-1"
        >
          <NameLockup />
        </div>

        {/* Portrait: in flow on phones so it can never cover the buttons,
            pinned to the bottom on larger screens, in front of the name. */}
        <div className="relative z-10 mx-auto -mt-[8%] w-[56%] max-w-[240px] sm:absolute sm:bottom-0 sm:left-[57.5%] sm:mx-0 sm:mt-0 sm:h-[86svh] xl:h-[88svh] sm:w-auto sm:max-w-none sm:-translate-x-1/2">
          <div
            style={enterStyle("portrait")}
            className="hero-portrait enter-portrait relative aspect-[1600/1357] w-full [mask-image:linear-gradient(180deg,#000_84%,transparent)] sm:h-full sm:[mask-image:none]"
          >
            <Image
              src={PORTRAIT.src}
              alt={PORTRAIT.alt}
              fill
              priority
              sizes="(max-width: 640px) 60vw, 780px"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="relative z-20 mt-auto pt-3 sm:max-w-[400px] sm:pt-0 xl:max-w-[520px]">
          <p
            style={enterStyle("kicker")}
            className="enter-rise inline-flex items-center gap-2 rounded-full border border-[var(--hero-amber)]/35 bg-[var(--hero-amber)]/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--hero-ink)] sm:text-[11px]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--hero-amber)]"
            />
            {HERO_COPY.kicker}
          </p>

          <h2
            style={enterStyle("headline")}
            className="enter-rise mt-3 font-accent text-[clamp(1.45rem,2.55vw,2.15rem)] sm:mt-4 font-semibold leading-[1.14] text-[var(--hero-ink)]"
          >
            {HERO_COPY.headline}
          </h2>

          <p
            style={enterStyle("subline")}
            className="enter-rise mt-2 max-w-[560px] text-[12.5px] sm:mt-3 leading-relaxed text-[var(--hero-ink-dim)] sm:text-[13.5px]"
          >
            {HERO_COPY.subline}
          </p>

          <div
            style={enterStyle("actions")}
            className="enter-rise mt-4 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3"
          >
            <a
              href="#projects"
              data-cursor="button"
              className="hero-cta focus-ring inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold transition-shadow duration-300 sm:px-5 sm:py-3 sm:text-[13px]"
            >
              View Projects
              <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
            </a>

            <a
              href={`mailto:${SITE.email}`}
              data-cursor="button"
              className="hero-pill focus-ring inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--hero-ink)] transition-colors duration-300 hover:bg-white/15 sm:px-5 sm:py-3 sm:text-[13px]"
            >
              <Mail size={15} aria-hidden="true" />
              Email Me
            </a>

            <a
              href="/resume.pdf"
              download="Sumit-Deore-Resume.pdf"
              data-cursor="button"
              className="hero-pill focus-ring inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--hero-ink)] transition-colors duration-300 hover:bg-white/15 sm:px-5 sm:py-3 sm:text-[13px]"
            >
              <Download size={15} aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Bottom rail: coordinates left, scroll cue right */}
        <div
          style={enterStyle("rail")}
          className="enter-rise relative z-20 mt-4 flex items-end justify-between gap-3 sm:mt-10"
        >
          <span className="hero-loc inline-flex items-center gap-2 rounded-full px-3 py-2 text-[9px] font-medium uppercase tracking-[0.14em] text-[var(--hero-ink-dim)] sm:text-[10px] sm:tracking-[0.16em]">
            <MapPin size={12} className="text-[var(--hero-amber)]" aria-hidden="true" />
            {HERO_COPY.location}
            <span aria-hidden="true" className="opacity-40">
              //
            </span>
            {HERO_COPY.coords}
          </span>

          <span className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[var(--hero-ink-dim)] sm:flex">
            Scroll to explore
            <Sparkle />
          </span>
        </div>
      </div>
    </section>
  );
}

/** Four-point sparkle used next to the scroll cue. */
function Sparkle() {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-4 w-4 text-[var(--hero-ink)]"
      aria-hidden="true"
      fill="currentColor"
      animate={{ opacity: [0.55, 1, 0.55], scale: [0.92, 1.06, 0.92] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M12 1.6c.9 7.1 3.3 9.5 10.4 10.4-7.1.9-9.5 3.3-10.4 10.4-.9-7.1-3.3-9.5-10.4-10.4C8.7 11.1 11.1 8.7 12 1.6Z" />
    </motion.svg>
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
 *
 * The fill is a vertical gradient at low alpha, so the warm backdrop, its grid
 * and its glow read through the letterforms — frosted glass, not paint.
 */
function NameLockup() {
  return (
    <>
      {/* Desktop / tablet: one line, bled past both edges like the reference */}
      <svg
        viewBox="0 0 963.4 175"
        className="hero-name -ml-[2.5%] hidden w-[105%] max-w-none sm:block"
        role="presentation"
        focusable="false"
      >
        <defs>
          <linearGradient
            id="hero-name-desktop"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="880"
            y2="176"
          >
            <stop offset="0%" stopColor="#fffaf4" stopOpacity="0.92" />
            <stop offset="30%" stopColor="#fdf3e6" stopOpacity="0.80" />
            <stop offset="65%" stopColor="#f7e9d7" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#efdcc4" stopOpacity="0.46" />
          </linearGradient>
        </defs>
        <text
          x="0"
          y="172"
          fontSize="200"
          textLength="963.4"
          lengthAdjust="spacing"
          fill="url(#hero-name-desktop)"
          stroke="#fff6ec"
          strokeOpacity="0.1"
          strokeWidth="1"
        >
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
        <defs>
          <linearGradient
            id="hero-name-mobile"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="880"
            y2="782"
          >
            <stop offset="0%" stopColor="#fffaf4" stopOpacity="0.90" />
            <stop offset="32%" stopColor="#fdf3e6" stopOpacity="0.78" />
            <stop offset="68%" stopColor="#f7e9d7" stopOpacity="0.60" />
            <stop offset="100%" stopColor="#efdcc4" stopOpacity="0.44" />
          </linearGradient>
        </defs>
        <text
          x="0"
          y="373"
          fontSize="434"
          textLength="1000"
          lengthAdjust="spacing"
          fill="url(#hero-name-mobile)"
          stroke="#fff6ec"
          strokeOpacity="0.1"
          strokeWidth="1.6"
        >
          SUMIT
        </text>
        <text
          x="0"
          y="773"
          fontSize="434"
          textLength="1000"
          lengthAdjust="spacing"
          fill="url(#hero-name-mobile)"
          stroke="#fff6ec"
          strokeOpacity="0.1"
          strokeWidth="1.6"
        >
          DEORE
        </text>
      </svg>
    </>
  );
}
