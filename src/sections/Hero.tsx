"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { SITE } from "@/data/site";
import { PointerParallax } from "@/components/motion/PointerParallax";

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

/* ENTRY SEQUENCE
   His brief, in his words: the name types out one letter at a time, then the
   portrait arrives, then everything else appears. He then asked for the whole
   entry to run 3-4 seconds and to be as smooth as possible: the beats are
   stretched and every move is a long ease-out. So:

     0 ms     the nav pill is already there and never animates. It is the frame
              of the page, not content, and a nav that fades in late reads as a
              broken page.
     0 ms     SUMIT DEORE starts typing: one character every 145 ms, each taking
              200 ms to come up, so each letter is still settling as the next
              begins and the line flows instead of ticking. The last one lands
              at 1650 ms.
     1700 ms  the portrait arrives: it is invisible while the name types, then
              comes up and rises 26 px into place over 1100 ms, coming to rest
              at 2800 ms.
     2600 ms  the eyebrow, kicker, headline, sub-line, the three buttons and the
              bottom rail all come up together over 900 ms, landing at 3500 ms.

   Nothing starts or stops abruptly and nothing moves linearly: the characters
   ease in over 200 ms, the copy group and the portrait each ride a long
   ease-out, and the caret steps at exactly the typing rate before fading out
   over 240 ms as the last letter lands.

   Nothing is appended to the DOM. Every character is its own <tspan> sitting in
   its final position from the first frame, and only its opacity changes, so the
   wordmark never reflows and both words keep their exact bleed off the edges.
   Measured in the browser, the tspan lockup and the original single text run
   report the same computed length (963.416) and identical per-character boxes,
   so the finished hero is pixel-for-pixel the one that was there before.

   The caret is a separate <rect> that steps through the measured character
   positions and fades out as the last letter lands, so it is never left sitting
   at the end of the word. The advances below are Anton's, read off the rendered
   lockup with getStartPositionOfChar at the two font sizes.

   Keyframes and the reduced-motion switch-off live in globals.css under
   "Hero entry choreography". It is all CSS, so the first character starts on
   first paint with no hydration wait and nothing flashes. */
/* Character advances (user units) for each lockup. */
const NAME_X_WIDE = [
  0, 92.281, 187.014, 336.233, 381.544, 460.653, 507.527, 606.167, 688.494,
  785.759, 881.071,
] as const;
const NAME_X_SUMIT = [0, 200.359, 406.016, 729.922, 828.344] as const;
const NAME_X_DEORE = [0, 216.73, 398.07, 611.832, 821.344] as const;

/** Inline custom properties, typed for JSX. */
function cssVars(vars: Record<string, string>): CSSProperties {
  return vars as CSSProperties;
}

/* Everything after the portrait: one group, one delay, so it reads as
   "and then the rest of the page arrives". */
const REST_ENTER = cssVars({
  "--enter-delay": "2600ms",
  "--enter-y": "14px",
  "--enter-dur": "900ms",
});

const PORTRAIT_ENTER = cssVars({
  "--enter-delay": "1700ms",
  "--enter-y": "26px",
  "--enter-dur": "1100ms",
});

/** The wordmark text, one character per <tspan>, in typing order. */
function TypedName({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {Array.from(text).map((char, i) => (
        <tspan
          key={`${char}-${i}`}
          className="hero-char"
          style={cssVars({ "--i": String(offset + i) })}
        >
          {char === " " ? "\u00A0" : char}
        </tspan>
      ))}
    </>
  );
}

type CaretProps = {
  variant: "wide" | "narrow";
  /** Character start positions; the first one is the insertion point at t=0. */
  xs: readonly number[];
  startMs: number;
  stepMs: number;
  fadeAtMs: number;
  y: number;
  height: number;
  width: number;
};

/** The typing caret: jumps a character at a time, then fades away. */
function Caret({
  variant,
  xs,
  startMs,
  stepMs,
  fadeAtMs,
  y,
  height,
  width,
}: CaretProps) {
  const style: Record<string, string> = {
    "--caret-start": `${startMs}ms`,
    "--caret-step": `${stepMs}ms`,
    "--caret-fade-at": `${fadeAtMs}ms`,
  };
  xs.forEach((x, i) => {
    if (i > 0) style[`--x${i}`] = `${x}px`;
  });
  return (
    <rect
      className={`hero-caret hero-caret-${variant}`}
      x="0"
      y={y}
      width={width}
      height={height}
      rx={width / 2}
      style={cssVars(style)}
    />
  );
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
        <PointerParallax className="absolute inset-0" strength={5}>
          <div className="hero-grid absolute inset-0" />
        </PointerParallax>
        <div className="hero-vignette absolute inset-0" />
        <div className="hero-grain absolute inset-0" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1560px] flex-col px-5 pb-6 pt-[72px] sm:px-10 sm:pb-8 sm:pt-[148px]">
        <p
          style={REST_ENTER}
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
          className="relative z-0 mt-2 w-full select-none sm:mt-1"
        >
          <PointerParallax strength={9}>
            <NameLockup />
          </PointerParallax>
        </div>

        {/* Portrait: in flow on phones so it can never cover the buttons,
            pinned to the bottom on larger screens, in front of the name. */}
        <div className="relative z-10 mx-auto -mt-[8%] w-[56%] max-w-[240px] sm:absolute sm:bottom-0 sm:left-[57.5%] sm:mx-0 sm:mt-0 sm:h-[86svh] xl:h-[88svh] sm:w-auto sm:max-w-none sm:-translate-x-1/2">
          <PointerParallax strength={16} rotate={2} scale={1.04} className="w-full sm:h-full">
            <div
              style={PORTRAIT_ENTER}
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
          </PointerParallax>
        </div>

        <div className="relative z-20 mt-auto pt-3 sm:max-w-[400px] sm:pt-0 xl:max-w-[520px]">
          <p
            style={REST_ENTER}
            className="enter-rise inline-flex items-center gap-2 rounded-full border border-[var(--hero-amber)]/35 bg-[var(--hero-amber)]/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--hero-ink)] sm:text-[11px]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--hero-amber)]"
            />
            {HERO_COPY.kicker}
          </p>

          <h2
            style={REST_ENTER}
            className="enter-rise mt-3 font-accent text-[clamp(1.45rem,2.55vw,2.15rem)] sm:mt-4 font-semibold leading-[1.14] text-[var(--hero-ink)]"
          >
            {HERO_COPY.headline}
          </h2>

          <p
            style={REST_ENTER}
            className="enter-rise mt-2 max-w-[560px] text-[12.5px] sm:mt-3 leading-relaxed text-[var(--hero-ink-dim)] sm:text-[13.5px]"
          >
            {HERO_COPY.subline}
          </p>

          <div
            style={REST_ENTER}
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
          style={REST_ENTER}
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
          <TypedName text="SUMIT DEORE" />
        </text>
        <Caret
          variant="wide"
          xs={NAME_X_WIDE}
          startMs={0}
          stepMs={1450}
          fadeAtMs={1450}
          y={0}
          height={172}
          width={11}
        />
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
          <TypedName text="SUMIT" />
        </text>
        <Caret
          variant="narrow"
          xs={NAME_X_SUMIT}
          startMs={0}
          stepMs={580}
          fadeAtMs={580}
          y={0}
          height={373}
          width={22}
        />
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
          <TypedName text="DEORE" offset={5} />
        </text>
        <Caret
          variant="narrow"
          xs={NAME_X_DEORE}
          startMs={725}
          stepMs={580}
          fadeAtMs={1305}
          y={400}
          height={373}
          width={22}
        />
      </svg>
    </>
  );
}
