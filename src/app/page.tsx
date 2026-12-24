import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { PuneIntro } from "@/sections/PuneIntro";
import { Skills } from "@/sections/Skills";
import { TechOrbit } from "@/sections/TechOrbit";
import { Concepts } from "@/sections/Concepts";
import { Tools } from "@/sections/Tools";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { AISection } from "@/sections/AISection";
import { GitHubStats } from "@/sections/GitHubStats";
import { Contact } from "@/sections/Contact";

export const metadata: Metadata = {
  description:
    "Full-Stack Developer in Pune building web apps and developer tools with React, Next.js, TypeScript and Java. Open to full-time roles.",
  alternates: {
    canonical: "https://sumitsdeore.vercel.app",
  },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://sumitsdeore.vercel.app",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <Navbar variant="hero" />
      <main className="relative overflow-hidden">
        <Hero />
        <Projects />
        <About />
        <PuneIntro />
        <Skills />
        <Concepts />
        <Tools />
        <TechOrbit />
        <Experience />
        <AISection />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
