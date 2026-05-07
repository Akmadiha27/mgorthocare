"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Shield } from "lucide-react"

import { gallery } from "@/data/site"
import { SectionHeader } from "@/components/marketing/section-header"
import { easeOutExpo } from "@/lib/motion-presets"
import { Button } from "@/components/ui/button"

export function GalleryPreview() {
  const first = gallery[0]
  if (!first) return null

  return (
    <section className="border-y border-border/45 bg-muted/15 section-y">
      <div className="shell-x space-y-12 md:space-y-14">
        <SectionHeader
          eyebrow="Before / after gallery"
          eyebrowTone="blue"
          title="Visual narratives with clinical humility."
          description="Educational radiographic samples—outcomes are individual. Full case context lives on the gallery page."
          aside={
            <Button
              nativeButton={false}
              render={<Link href="/gallery" />}
              size="lg"
              className="h-11 rounded-2xl px-7 font-semibold shadow-md md:h-[2.75rem]"
            >
              View gallery{" "}
              <ArrowRight className="size-4" aria-hidden strokeWidth={2} />
            </Button>
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
          className="grid gap-7 lg:grid-cols-2 lg:items-stretch xl:gap-9"
        >
          <div className="glass-panel flex flex-col space-y-5 rounded-[2rem] p-5 lg:p-7">
            <p className="font-heading px-1 text-[1.2rem] font-semibold tracking-tight">
              {first.title}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2.5">
                <p className="px-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Before planning
                </p>
                <div className="relative aspect-square overflow-hidden rounded-[1.25rem] shadow-inner ring-1 ring-black/[0.04]">
                  <Image
                    src={first.beforeSrc}
                    alt="Before orthopaedic intervention — illustrative clinical reference"
                    fill
                    sizes="(max-width:768px) 100vw, 25vw"
                    className="object-cover grayscale"
                  />
                </div>
              </div>
              <div className="space-y-2.5">
                <p className="px-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  After milestone
                </p>
                <div className="relative aspect-square overflow-hidden rounded-[1.25rem] shadow-inner ring-1 ring-black/[0.04]">
                  <Image
                    src={first.afterSrc}
                    alt="Recovery milestone — illustrative educational image"
                    fill
                    sizes="(max-width:768px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <p className="border-t border-border/50 px-1 pt-4 text-[0.8rem] leading-relaxed text-muted-foreground">
              {first.caption}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-brand-yellow/45 bg-gradient-to-br from-brand-yellow/[0.12] via-brand-yellow/[0.05] to-primary/[0.04] px-9 py-10 shadow-[0_40px_80px_-54px_rgb(15_43_92_/_25%)] ring-1 ring-brand-blue/[0.07]">
            <div className="pointer-events-none absolute -right-16 top-6 h-40 w-40 rounded-full bg-brand-yellow/25 blur-3xl" aria-hidden />
            <div className="relative flex size-11 items-center justify-center rounded-2xl bg-background/80 text-brand-blue shadow-sm ring-1 ring-border/40">
              <Shield className="size-5" aria-hidden strokeWidth={1.75} />
            </div>
            <h3 className="font-heading relative mt-6 text-[1.5rem] font-semibold leading-snug tracking-tight">
              Verify details before you commit
            </h3>
            <p className="relative mt-4 text-[0.9rem] leading-relaxed tracking-tight text-muted-foreground">
              We welcome questions about implant philosophy, LOS expectations,
              anaesthesia modality, physiotherapy ladders, and return-to-office
              planning.
            </p>
            <ul className="relative mt-7 space-y-3.5 text-[0.875rem] tracking-tight text-muted-foreground">
              <li className="flex gap-3">
                <span className="font-semibold text-primary">●</span>
                Transparent costing conversations when packages apply.
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-primary">●</span>
                Digitally friendly sharing for prior MRI and reports.
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-primary">●</span>
                Second opinions respected—bring your questions in writing.
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
