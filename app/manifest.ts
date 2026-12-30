import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Travello – Wyskocz gdzieś po zajęciach",
    short_name: "Travello",
    description: "Zaplanuj krótki wyjazd na swoją kieszeń.",
    lang: "pl",
    start_url: "/",
    display: "standalone",
    theme_color: "#006a75",
    background_color: "#fffaf0",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
