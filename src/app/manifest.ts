import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VEDAVERBA – Fun, interactive French classes",
    short_name: "VEDAVERBA",
    description:
      "Fun, interactive online French classes for every level, from A1 beginners to TEF / TCF Canada and DELF exam preparation.",
    start_url: "/",
    display: "standalone",
    background_color: "#f9fbff",
    theme_color: "#ffffff",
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
