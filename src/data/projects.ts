export type Project = {
  slug: string;
  title: string;
  /** One sentence: what it actually does. */
  summary: string;
  /** Short subtitle used above the case study. */
  description: string;
  longDescription: string;
  tech: string[];
  features: string[];
  links: { live?: string; github?: string };
  year: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "aegis",
    title: "Aegis",
    summary:
      "A VS Code extension that statically analyses a Java and Spring Boot codebase and shows what a refactor will break before you touch it.",
    description: "Developer Intelligence Platform — VS Code Extension",
    longDescription:
      "A VS Code extension that performs static analysis on Spring Boot applications to predict the impact of code changes before refactoring. Built an AST-based analysis engine to extract code structure and relationships across controllers, services, repositories, DTOs, and entities, then visualizes the resulting dependency graph interactively.",
    tech: [
      "Java 21",
      "Spring Boot",
      "TypeScript",
      "VS Code API",
      "JavaParser",
      "React",
      "React Flow",
    ],
    features: [
      "AST-based static analysis of Java sources with JavaParser",
      "Dependency graph, cycle and layering analysis to trace change impact",
      "Composite risk score for every type, shown in a dashboard inside VS Code",
      "Spring stereotype and endpoint views, with URL paths reported as unavailable rather than guessed",
      "Falls back to a bundled sample analysis, labelled as such, when no JDK 21+ is available",
    ],
    links: { github: "https://github.com/sumitsdeore/AEGIS" },
    year: "2026",
  },
  {
    slug: "skillissue-ai",
    title: "SkillIssue AI",
    summary:
      "An AI career platform that audits a résumé, scores it for ATS, finds skill gaps and runs mock interviews.",
    description: "AI-Powered Developer Intelligence Platform",
    longDescription:
      "A platform that evaluates developer profiles and generates personalized career diagnostics, skill-gap analysis, and learning roadmaps. Uses AI-driven evaluation workflows to produce structured recommendations for interview preparation and technical growth.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "Gemini API"],
    features: [
      "Resume audits with ATS scoring and recruiter red flags",
      "AI-driven skill-gap analysis and personalized roadmaps",
      "Job matching and mock interview workflows",
      "Google sign-in with per-user accounts",
    ],
    links: {
      live: "https://skillissue-ai.onrender.com",
      github: "https://github.com/sumitsdeore/Skillissue-AI",
    },
    year: "2026",
  },
];
