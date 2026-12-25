import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/site";

export const dynamic = "force-static";

/** Lets phones add Bonjour to the home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bonjour",
    short_name: "Bonjour",
    description: "Learn French from A1 to C2, step by step.",
    start_url: `${BASE_PATH}/`,
    scope: `${BASE_PATH}/`,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#002395",
    icons: [{ src: `${BASE_PATH}/icon.svg`, sizes: "any", type: "image/svg+xml" }],
  };
}
