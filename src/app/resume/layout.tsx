import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Resume | Sumit Deore" },
  description:
    "Interactive CV of Sumit Deore, Full-Stack Developer in Pune. Projects (AEGIS, SkillIssue), experience (Àkanní), academic timeline and toolkit.",
  alternates: {
    canonical: "https://sumitsdeore.vercel.app/resume",
  },
  openGraph: {
    title: "Resume | Sumit Deore | Full-Stack Developer",
    description:
      "Interactive CV of Sumit Deore, Full-Stack Developer in Pune. Projects (AEGIS, SkillIssue), experience (Àkanní), academic timeline and toolkit.",
    url: "https://sumitsdeore.vercel.app/resume",
    siteName: "Sumit Deore Portfolio",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "https://sumitsdeore.vercel.app/og.png",
        width: 1200,
        height: 630,
        alt: "Sumit Deore, Full-Stack Developer in Pune",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume | Sumit Deore | Full-Stack Developer",
    description:
      "Interactive CV of Sumit Deore, Full-Stack Developer in Pune. Projects (AEGIS, SkillIssue), experience (Àkanní), academic timeline and toolkit.",
    images: ["https://sumitsdeore.vercel.app/og.png"],
  },
};

// The CV page is a profile page for the same Person node the root layout
// defines, so search engines treat /resume as part of the same identity.
const resumeLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://sumitsdeore.vercel.app/resume#profilepage",
  url: "https://sumitsdeore.vercel.app/resume",
  name: "Resume — Sumit Deore, Full-Stack Developer in Pune",
  inLanguage: "en-IN",
  isPartOf: { "@id": "https://sumitsdeore.vercel.app/#website" },
  about: { "@id": "https://sumitsdeore.vercel.app/#person" },
  mainEntity: { "@id": "https://sumitsdeore.vercel.app/#person" },
};

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resumeLd) }}
      />
      {children}
    </>
  );
}
