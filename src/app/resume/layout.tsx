import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume | Sumit Deore",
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

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
