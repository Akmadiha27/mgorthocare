import type { Metadata } from "next"
import Link from "next/link"

import { InnerPageHeader } from "@/components/marketing/inner-page-header"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { testimonials } from "@/data/site"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Patient stories",
  description:
    "Anonymised patient perspectives on fracture care, arthroscopy, and joint replacements at MG Ortho Care.",
}

export default function TestimonialsPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="Testimonials"
        title="What patients emphasise repeatedly"
        subtitle="Comfort with communication, pacing, and follow-up—not just operative skill alone."
      />
      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-[2rem] border border-brand-yellow/30 bg-brand-yellow/10 p-8">
          <p className="font-heading text-2xl font-bold">
            {testimonials.length} spotlight stories
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Identities masked for HIPAA-style privacy locally—swap in verified
            video testimonials when clinically appropriate and consented.
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/appointment" />}
            className="mt-6 rounded-xl"
          >
            Add your recovery story soon
          </Button>
        </div>
      </section>
      <TestimonialsSection />
    </>
  )
}
