import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Somicus",
    short_name: "Somicus",
    description:
      "Somicus entwickelt Automatisierung für bestehende Branchensoftware, ohne Systemwechsel. Jetzt in der Pilotphase.",
    start_url: "/",
    display: "standalone",
    background_color: "#080c0e",
    theme_color: "#080c0e",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
