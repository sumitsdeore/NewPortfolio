import type { Metadata } from "next";
import { Syncopate, Syne, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

const syncopate = Syncopate({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-syncopate",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

// Hero display face: condensed heavy grotesque used for the giant name in the
// hero. Self-hosted (single latin woff2, ~18 KB) so the build never depends on
// a network fetch at compile time.
const anton = localFont({
  src: "../fonts/Anton-latin.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-hero",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sumitsdeore.vercel.app"),
  title: {
    default: "Sumit Deore — Full-Stack Developer, Pune",
    template: "%s | Sumit Deore",
  },
  description:
    "Full-Stack Developer in Pune building web apps and developer tools with React, Next.js, TypeScript and Java. Open to full-time roles.",
  keywords: [
    "Sumit Deore",
    "Sumit S Deore",
    "Sumit Deore Developer",
    "Sumit Deore Portfolio",
    "Sumit Deore Pune",
    "Sumit Deore GitHub",
    "software developer in Pune",
    "fresher software developer Pune",
    "full stack developer Pune",
    "BCA graduate software developer Pune",
    "React developer Pune",
    "hire full stack developer Pune",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Java",
    "Spring Boot",
    "VS Code Extensions",
    "Web Development",
  ],
  authors: [{ name: "Sumit Deore" }],
  creator: "Sumit Deore",
  publisher: "Sumit Deore",
  category: "technology",
  openGraph: {
    title: "Sumit Deore — Full-Stack Developer, Pune",
    description:
      "Full-Stack Developer in Pune building web apps and developer tools with React, Next.js, TypeScript and Java. Open to full-time roles.",
    url: "https://sumitsdeore.vercel.app",
    siteName: "Sumit Deore Portfolio",
    locale: "en_US",
    type: "website",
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
    title: "Sumit Deore — Full-Stack Developer, Pune",
    description:
      "Full-Stack Developer in Pune building web apps and developer tools with React, Next.js, TypeScript and Java. Open to full-time roles.",
    images: ["https://sumitsdeore.vercel.app/og.png"],
  },
  alternates: {
    canonical: "https://sumitsdeore.vercel.app",
  },
  robots: { index: true, follow: true },
  // Hints Bing and the smaller engines read for local intent. Google ignores
  // these tags and uses the postal address in the Person schema instead.
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Pune",
    ICBM: "18.5204, 73.8567",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
    },
  },
};

const PUNE = {
  "@type": "PostalAddress",
  addressLocality: "Pune",
  addressRegion: "Maharashtra",
  addressCountry: "IN",
} as const;

const DESCRIPTION =
  "Full-Stack Developer in Pune building web apps and developer tools with React, Next.js, TypeScript and Java. Open to full-time roles.";

// One graph for the whole site: who he is, where he works from, what he is
// looking for, and which page this is. The Person node is defined here so every
// page can point at it by @id.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://sumitsdeore.vercel.app/#person",
      "name": "Sumit Deore",
      "alternateName": "Sumit Sandip Deore",
      "jobTitle": "Full-Stack Developer",
      "url": "https://sumitsdeore.vercel.app",
      "image": "https://sumitsdeore.vercel.app/MyPhoto.png",
      "email": "mailto:deoresumit09@gmail.com",
      "description": DESCRIPTION,
      "address": PUNE,
      "homeLocation": {
        "@type": "Place",
        "address": PUNE
      },
      "areaServed": [
        { "@type": "City", "name": "Pune" },
        { "@type": "Country", "name": "India" }
      ],
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Full-Stack Developer",
        "occupationLocation": { "@type": "City", "name": "Pune" },
        "skills":
          "React, Next.js, TypeScript, JavaScript, Java, Spring Boot, Node.js, PostgreSQL, MongoDB, Docker, Git"
      },
      "seeks": {
        "@type": "Demand",
        "name": "Full-time full-stack or software developer role in Pune"
      },
      "sameAs": [
        "https://github.com/sumitsdeore",
        "https://www.linkedin.com/in/sumitsdeore/"
      ],
      "alumniOf": [
        {
          "@type": "EducationalOrganization",
          "name": "MIT World Peace University, Pune"
        },
        {
          "@type": "EducationalOrganization",
          "name": "Vellore Institute of Technology (VIT)"
        }
      ],
      "knowsAbout": [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Java",
        "Spring Boot",
        "MongoDB",
        "PostgreSQL",
        "Docker",
        "Kubernetes",
        "AI",
        "Software Engineering",
        "VS Code Extensions",
        "Web Development"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://sumitsdeore.vercel.app/#website",
      "url": "https://sumitsdeore.vercel.app",
      "name": "Sumit Deore Portfolio",
      "description": DESCRIPTION,
      "inLanguage": "en-IN",
      "publisher": {
        "@id": "https://sumitsdeore.vercel.app/#organization"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://sumitsdeore.vercel.app/#organization",
      "name": "Sumit Deore",
      "url": "https://sumitsdeore.vercel.app",
      "logo": "https://sumitsdeore.vercel.app/MyPhoto.png",
      "address": PUNE,
      "sameAs": [
        "https://github.com/sumitsdeore",
        "https://www.linkedin.com/in/sumitsdeore/"
      ]
    },
    {
      "@type": "ProfilePage",
      "@id": "https://sumitsdeore.vercel.app/#profilepage",
      "url": "https://sumitsdeore.vercel.app",
      "name": "Sumit Deore — Full-Stack Developer in Pune",
      "description": DESCRIPTION,
      "inLanguage": "en-IN",
      "isPartOf": { "@id": "https://sumitsdeore.vercel.app/#website" },
      "about": { "@id": "https://sumitsdeore.vercel.app/#person" },
      "mainEntity": { "@id": "https://sumitsdeore.vercel.app/#person" }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syncopate.variable} ${syne.variable} ${plusJakarta.variable} ${anton.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.github.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://api.github.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <div className="noise" />
        <ScrollProgress />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
