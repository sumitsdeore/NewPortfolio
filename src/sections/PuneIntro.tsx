import Link from "next/link";

/**
 * The one block on the page written for the searches a Pune recruiter types:
 * who he is, where he is, what he builds, and what he is looking for.
 *
 * It also gives the two case-study pages their only crawlable inbound links
 * from the homepage. The project cards open a modal, so the "View full case
 * study" links only exist in the DOM after a click, which left /projects/aegis
 * and /projects/skillissue-ai orphaned in the server-rendered HTML.
 */
const linkClass =
  "text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white";

export function PuneIntro() {
  return (
    <section id="pune" className="relative mx-auto max-w-4xl px-6 py-24">
      <span className="eyebrow">Pune</span>

      <h2 className="mt-3 text-balance text-4xl font-medium text-white sm:text-5xl">
        A full-stack developer in Pune, looking for a first full-time role.
      </h2>

      <div className="mt-6 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
        <p>
          I build web applications end to end: React, Next.js and TypeScript on
          the front, Node.js or Java with Spring Boot behind it, PostgreSQL and
          MongoDB holding the data, Git and Docker around the edges. During my
          internship at Àkanní I worked in Agile sprints, turning Figma designs
          into responsive, reusable components inside a version-controlled team
          that reviewed its own code.
        </p>

        <p>
          Two projects show the range.{" "}
          <Link href="/projects/aegis" className={linkClass}>
            Aegis
          </Link>{" "}
          is a VS Code extension written in Java 21, Spring Boot and TypeScript
          that reads a Spring Boot codebase and shows what a change will break
          before it is made.{" "}
          <Link href="/projects/skillissue-ai" className={linkClass}>
            SkillIssue AI
          </Link>{" "}
          is a developer tool built in React, TypeScript and Tailwind against
          REST APIs.
        </p>

        <p>
          I live in Pune. I finished a BCA at MIT World Peace University here in
          2026 and am now doing an online MCA with VIT. I can start immediately
          and am looking for entry-level or fresher software developer roles,
          on-site in Pune or remote. My{" "}
          <Link href="/resume" className={linkClass}>
            resume
          </Link>{" "}
          has the full detail, and my email is below.
        </p>
      </div>
    </section>
  );
}
