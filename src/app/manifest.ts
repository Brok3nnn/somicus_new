import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Somicus",
    short_name: "Somicus",
    description:
      "Somicus entwickelt Automatisierung für bestehende Branchensoftware, ohne Systemwechsel. Jetzt in der Pilotphase.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
