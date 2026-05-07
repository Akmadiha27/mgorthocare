import type { MetadataRoute } from "next"

import { getSiteUrl } from "@/lib/env"

const routes = [
  "/",
  "/about",
  "/treatments",
  "/surgeries",
  "/gallery",
  "/testimonials",
  "/appointment",
  "/contact",
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl()

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    priority: route === "/" ? 1 : 0.85,
    changeFrequency: "weekly",
  }))
}
