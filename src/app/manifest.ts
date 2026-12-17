import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ignitea — Aplikacje Webowe & Praktyczne AI dla MŚP",
    short_name: "Ignitea",
    description:
      "Interaktywne aplikacje webowe i praktyczne automatyzacje AI dla małych i średnich firm.",
    start_url: "/pl",
    display: "standalone",
    background_color: "#FAFAFA",
    theme_color: "#EA580C",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
