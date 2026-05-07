import type { Metadata } from "next"

import { GalleryCarousel } from "@/components/gallery/gallery-carousel"
import { InnerPageHeader } from "@/components/marketing/inner-page-header"
import { gallery } from "@/data/site"

export const metadata: Metadata = {
  title: "Clinical gallery",
  description:
    "Before and after orthopaedic milestones—education focused, HIPAA-aware workflow recommended for production PHI.",
}

export default function GalleryPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="Imaging journeys"
        title="Before / after education gallery"
        subtitle="Demonstrative visuals only—not a guarantee of identical outcomes."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-16">
        <GalleryCarousel items={gallery} />
      </div>
    </>
  )
}
