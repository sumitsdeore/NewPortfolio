import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { RevealController } from "@/components/motion/RevealController";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

// The hero's display face: condensed heavy grotesque, used for the giant name
// in the hero and now for every oversized heading on the site. Self-hosted
// (single latin woff2, ~18 KB) so the build never depends on a network fetch at
// compile time.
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
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://sumitsdeore.vercel.app/#person",
      "name": "Sumit Deore",
      "jobTitle": "Full-Stack Developer",
      "url": "https://sumitsdeore.vercel.app",
      "image": "https://sumitsdeore.vercel.app/MyPhoto.png",
      "description": "Full-Stack Developer in Pune building web apps and developer tools with React, Next.js, TypeScript and Java. Open to full-time roles.",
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
        "MongoDB",
        "Firebase",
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
      "description": "Full-Stack Developer in Pune building web apps and developer tools with React, Next.js, TypeScript and Java. Open to full-time roles.",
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
      "sameAs": [
        "https://github.com/sumitsdeore",
        "https://www.linkedin.com/in/sumitsdeore/"
      ]
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${plusJakarta.variable} ${anton.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.github.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://api.github.com" />
        {/* Arms the reveal system before first paint, and only when the browser
            can observe intersections and motion is welcome. If this never runs
            - no JS, reduced motion - every reveal simply stays visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(!window.matchMedia||!('IntersectionObserver' in window))return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.documentElement.dataset.reveal='on';}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <div className="noise" />
        <ScrollProgress />
        <RevealController />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
