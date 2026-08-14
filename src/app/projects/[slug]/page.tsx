import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, Sparkles, CheckCircle2, Layers, Cpu } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { PROJECTS } from "@/data/projects";
import { Footer } from "@/components/layout/Footer";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | Sumit Deore",
      description: "The requested project case study could not be found.",
    };
  }

  const title = `${project.title} — Case Study`;
  const description = `${project.description}. ${project.longDescription.slice(0, 140)}...`;
  const url = `https://sumitsdeore.vercel.app/projects/${project.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: "Sumit Deore Portfolio",
      images: [
        {
          url: "https://sumitsdeore.vercel.app/icon.png",
          width: 512,
          height: 512,
          alt: `${project.title} — Sumit Deore Portfolio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://sumitsdeore.vercel.app/icon.png"],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const otherProjects = PROJECTS.filter((p) => p.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://sumitsdeore.vercel.app",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Projects",
            "item": "https://sumitsdeore.vercel.app/#projects",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": project.title,
            "item": `https://sumitsdeore.vercel.app/projects/${project.slug}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `https://sumitsdeore.vercel.app/projects/${project.slug}#case-study`,
        "headline": `${project.title} — ${project.description}`,
        "name": project.title,
        "description": project.longDescription,
        "author": {
          "@type": "Person",
          "name": "Sumit Deore",
          "url": "https://sumitsdeore.vercel.app",
        },
        "creator": {
          "@type": "Person",
          "name": "Sumit Deore",
        },
        "dateCreated": project.year,
        "keywords": project.tech.join(", "),
        "url": `https://sumitsdeore.vercel.app/projects/${project.slug}`,
        "mainEntityOfPage": `https://sumitsdeore.vercel.app/projects/${project.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-12 md:py-20 font-body relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 -z-10 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_20%,transparent_80%)]" />

      {/* Ambient color blur */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[600px] rounded-full blur-[120px] opacity-20 -z-10"
        style={{
          background: "radial-gradient(circle, #FFB300 0%, transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-5xl">
        {/* Navigation Action Header */}
        <div className="flex items-center justify-between mb-12">
          <Link
            href="/"
            className="group flex items-center gap-2 rounded-full border border-white/5 bg-white/[0.02] px-4 py-2 text-xs text-muted hover:border-white/20 hover:text-white transition-all duration-300 focus-ring"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            Back to Portfolio
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/#projects"
              className="text-xs text-muted hover:text-white transition-colors hidden sm:block focus-ring rounded"
            >
              All Projects
            </Link>
            <Link
              href="/resume"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white hover:bg-white/10 transition-all focus-ring"
            >
              Resume
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <header className="border-b border-white/10 pb-12 mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="eyebrow text-[#FFB300]">{project.year}</span>
            <span className="text-muted-2">•</span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-0.5 text-[11px] font-accent text-white/70">
              Case Study
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white">
            {project.title}
          </h1>

          <p className="mt-4 text-xl sm:text-2xl text-muted font-light max-w-3xl leading-relaxed">
            {project.description}
          </p>

          {/* Action Links & Meta bar */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105 focus-ring shadow-[0_0_20px_rgba(255,255,255,0.15)]"
              >
                <FaGithub size={16} /> View on GitHub
              </a>
            )}

            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-white focus-ring hover:border-white/25"
              >
                <ExternalLink size={15} /> Live Preview
              </a>
            )}
          </div>
        </header>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column (8 cols): Overview & Features */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview Section */}
            <section className="glass rounded-3xl p-8 sm:p-10">
              <div className="flex items-center gap-2 mb-6 text-[#FFB300] font-accent text-xs font-bold uppercase tracking-widest">
                <Sparkles size={14} />
                Overview & Impact
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-4">
                About the Project
              </h2>
              <p className="text-muted leading-relaxed text-base sm:text-lg">
                {project.longDescription}
              </p>
            </section>

            {/* Key Features Section */}
            <section className="glass rounded-3xl p-8 sm:p-10">
              <div className="flex items-center gap-2 mb-6 text-[#FFB300] font-accent text-xs font-bold uppercase tracking-widest">
                <Layers size={14} />
                Core Capabilities
              </div>
              <h2 className="font-display text-2xl font-bold text-white mb-6">
                Key Features & Architecture
              </h2>

              <ul className="space-y-4">
                {project.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/5 bg-white/[0.01] p-4 text-sm sm:text-base text-muted transition-colors hover:border-white/10 hover:text-white"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#FFB300]"
                    />
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Column (4 cols): Tech Stack & Metadata */}
          <div className="lg:col-span-4 space-y-8">
            {/* Tech Stack Card */}
            <section className="glass rounded-3xl p-8">
              <div className="flex items-center gap-2 mb-6 text-[#FFB300] font-accent text-xs font-bold uppercase tracking-widest">
                <Cpu size={14} />
                Technologies
              </div>
              <h3 className="font-display text-lg text-white mb-4">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-xs text-white/80 transition-colors hover:border-white/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </section>

            {/* Project Quick Facts */}
            <section className="glass rounded-3xl p-8 space-y-4">
              <h3 className="font-display text-sm text-white uppercase tracking-wider">
                Project Info
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-muted">Author</span>
                  <span className="text-white font-medium">Sumit Deore</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-muted">Year</span>
                  <span className="text-white font-medium">{project.year}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-muted">Status</span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Complete / Open Source
                  </span>
                </div>
              </div>
            </section>

            {/* Other Projects Card */}
            {otherProjects.length > 0 && (
              <section className="glass rounded-3xl p-8">
                <h3 className="font-display text-sm text-white uppercase tracking-wider mb-4">
                  More Projects
                </h3>
                <div className="space-y-3">
                  {otherProjects.map((op) => (
                    <Link
                      key={op.slug}
                      href={`/projects/${op.slug}`}
                      className="group block rounded-2xl border border-white/5 bg-white/[0.01] p-4 transition-all hover:border-white/20 hover:bg-white/[0.03]"
                    >
                      <div className="flex items-center justify-between text-white font-medium text-sm">
                        <span>{op.title}</span>
                        <ArrowUpRight
                          size={14}
                          className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                        />
                      </div>
                      <p className="mt-1 text-xs text-muted line-clamp-2">
                        {op.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      <div className="mt-24">
        <Footer />
      </div>
    </div>
  );
}
