import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RGlobalstack",
    short_name: "RGlobalstack",
    description: "Enterprise SSDs and pre-terminated fiber cables",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1530",
    theme_color: "#0b1530",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/mark-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
