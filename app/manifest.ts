import type { MetadataRoute } from "next";

/** App-Symbol (Startbildschirm): vereinfachtes Logo A – gelbe Sprechblase mit «o» */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "online-Agency.ai",
    short_name: "online-Agency",
    start_url: "/",
    display: "browser",
    background_color: "#F6F3EC",
    theme_color: "#F6F3EC",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
