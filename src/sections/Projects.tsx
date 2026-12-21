"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SectionGlow } from "@/components/motion/SectionGlow";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { PROJECTS, type Project } from "@/data/projects";

import Link from "next/link";

const PROJECT_HEADING = {
  eyebrow: "Selected work",
  title: "Featured projects.",
  description:
    "A closer look at the systems and products I've architected end to end.",
} as const;

function ProjectCard({
  project,
  onOpen,
  depth = false,
}: {
  project: Project;
  onOpen: () => void;
  depth?: boolean;
}) {
  return (
    <article className="warm-card group relative flex min-h-[420px] w-full flex-col justify-end overflow-hidden rounded-2xl p-8 text-left sm:h-[min(58vh,560px)] sm:w-[520px] sm:shrink-0">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        style={{
          background:
            "linear-gradient(155deg, rgba(255, 138, 61, 0.30), rgba(16, 11, 8, 0.95) 55%, rgba(247, 168, 51, 0.20))",
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 grid-bg opacity-30" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 -z-10 h-64 w-64 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(circle, var(--hero-ember), transparent 70%)" }}
      />

      <div
        className="relative"
        style={depth ? { transform: "translateZ(38px)" } : undefined}
      >
        <span className="eyebrow">{project.year}</span>
        <h3 className="mt-3 font-display text-3xl uppercase tracking-tight text-white">
          {project.title}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--hero-ink-dim)]">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="warm-chip rounded-full px-2.5 py-1 text-[11px]">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="button"
              className="hero-cta focus-ring inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-bold transition-shadow duration-300"
            >
              Live site <ArrowUpRight size={13} />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="button"
              className="hero-pill focus-ring inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold text-[var(--hero-ink)] transition-colors duration-300 hover:bg-white/15"
            >
              <FaGithub size={13} /> GitHub
            </a>
          )}
          <button
            onClick={onOpen}
            data-cursor="button"
            className="focus-ring inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[var(--hero-ink-dim)] transition-colors hover:text-[var(--hero-ink)]"
          >
            Case study <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </article>
  );
}

/**
 * One card in the pinned stack.
 *
 * The card starts low, slightly turned and dimmed, then rises, straightens and
 * comes forward as the section scrolls. Each card starts a little later than
 * the one before it, so the row assembles rather than snapping into place.
 * Transform and opacity only, driven by the section's scroll progress.
 */
function StackCard({
  project,
  index,
  progress,
  onOpen,
}: {
  project: Project;
  index: number;
  progress: MotionValue<number>;
  onOpen: () => void;
}) {
  const start = 0.04 + index * 0.1;
  const y = useTransform(progress, [start, start + 0.3], [120, 0]);
  const rotate = useTransform(progress, [start, start + 0.3], [5, 0]);
  const scale = useTransform(progress, [start, start + 0.3], [0.95, 1]);
  const opacity = useTransform(progress, [start, start + 0.22], [0.55, 1]);

  return (
    <motion.div style={{ y, rotate, scale, opacity }} className="preserve-3d shrink-0">
      <Tilt3D className="tilt-card shrink-0">
        <ProjectCard project={project} onOpen={onOpen} depth />
      </Tilt3D>
    </motion.div>
  );
}

/**
 * Desktop: the section pins for a couple of screens.
 *
 * The heading is inside the pinned frame, so it stays put for the whole pin
 * while the cards assemble underneath it, and it releases with them when the
 * pin ends. The row itself drifts sideways by exactly the amount it overflows
 * the viewport, measured on mount and on resize.
 */
function PinnedProjects({ onOpen }: { onOpen: (project: Project) => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  // The exit. Once the pin lets go, the frame fades out over the first stretch
  // of its release instead of sliding away with the heading half cut off. This
  // is zero for the whole pin, so the heading is fully opaque until the pin ends.
  const { scrollYProgress: releaseProgress } = useScroll({
    target: sectionRef,
    offset: ["end end", "end start"],
  });
  const frameOpacity = useTransform(releaseProgress, [0, 0.55], [1, 0]);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setTravel(Math.max(0, track.scrollWidth - window.innerWidth + 80));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const x = useTransform(progress, [0, 1], [0, -travel]);

  // Reduced motion: no pin, no stack, no drift. Heading, then the cards in a row.
  if (reduce) {
    return (
      <div className="hidden md:block">
        <div className="section-shell pt-24">
          <SectionHeading {...PROJECT_HEADING} />
        </div>
        <div className="section-shell mt-10 flex gap-6 overflow-x-auto pb-4">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpen={() => onOpen(project)}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={sectionRef} className="relative hidden md:block md:h-[320vh]">
      <motion.div
        style={{ opacity: frameOpacity }}
        className="sticky top-0 flex h-[100svh] flex-col overflow-hidden"
      >
        {/* Anchored for the whole pin, released with the cards at the end. */}
        <div className="section-shell w-full shrink-0 pt-24 pb-6">
          <SectionHeading {...PROJECT_HEADING} />
        </div>

        <div className="flex min-h-0 flex-1 items-center overflow-hidden">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className={`flex gap-6 px-10 ${travel > 0 ? "" : "mx-auto"}`}
          >
            {PROJECTS.map((project, index) => (
              <StackCard
                key={project.slug}
                project={project}
                index={index}
                progress={progress}
                onOpen={() => onOpen(project)}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-[#060404]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="warm-card relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-8 sm:p-10"
      >
        <button
          onClick={onClose}
          data-cursor="button"
          aria-label="Close project details"
          className="absolute right-6 top-6 rounded-full border border-[var(--border)] p-2 text-[var(--hero-ink-dim)] hover:text-[var(--hero-ink)] focus-ring"
        >
          <X size={16} />
        </button>

        <span className="eyebrow">{project.year}</span>
        <h3 className="mt-3 font-display text-3xl uppercase tracking-tight text-white sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-4 text-[var(--hero-ink-dim)]">{project.longDescription}</p>

        <div className="mt-8">
          <h4 className="font-display text-sm uppercase tracking-wide text-white">Key features</h4>
          <ul className="mt-3 space-y-2">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-[var(--hero-ink-dim)]">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--hero-amber)]" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <h4 className="font-display text-sm uppercase tracking-wide text-white">Tech stack</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="warm-chip rounded-full px-3 py-1 text-xs">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={`/projects/${project.slug}`}
            data-cursor="button"
            className="hero-cta focus-ring inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-shadow duration-300"
          >
            View full case study <ArrowUpRight size={15} />
          </Link>
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="button"
              className="hero-pill focus-ring inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[var(--hero-ink)] hover:bg-white/15"
            >
              Live site <ArrowUpRight size={14} />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="button"
              className="hero-pill focus-ring inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[var(--hero-ink)] hover:bg-white/15"
            >
              <FaGithub size={15} /> GitHub
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative isolate pb-16 sm:pb-20">
      <SectionGlow align="right" size={0.12} />

      {/* Phones: heading in normal flow, cards one under the other. */}
      <div className="section-shell pt-20 md:hidden sm:pt-24">
        <SectionHeading {...PROJECT_HEADING} />
      </div>

      <PinnedProjects onOpen={setActive} />

      <div className="section-shell mt-10 flex flex-col gap-6 md:hidden">
        {PROJECTS.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.08} scale={0.97}>
            <ProjectCard project={project} onOpen={() => setActive(project)} />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <ProjectModal project={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
