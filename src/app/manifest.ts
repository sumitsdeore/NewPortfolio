import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sumit Deore — Full-Stack Developer, Pune",
    short_name: "Sumit Deore",
    description: "Portfolio and resume of Sumit Deore, Full-Stack Developer in Pune.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#FFB300",
    icons: [
      {
        src: "/icon.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
