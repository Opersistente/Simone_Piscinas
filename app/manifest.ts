import type { MetadataRoute } from "next";

import { SITE_NAME } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Simone Piscinas",
    description: "Piscinas, spas e área de lazer premium em Brusque - SC.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b5c73",
  };
}
