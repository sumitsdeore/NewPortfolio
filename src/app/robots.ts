import type { MetadataRoute } from "next";

const BASE_URL = "https://sumitsdeore.vercel.app";

// Everything on the site is public and worth crawling, including the Next.js
// bundles under /_next/ — blocking those stops Googlebot from rendering the
// page the way a visitor sees it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: "sumitsdeore.vercel.app",
  };
}
