"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { AlarmClock, PhoneCall } from "lucide-react"

import { emergencyBlurb } from "@/data/site"
import { getTelHref } from "@/lib/env"
import { fadeScale } from "@/lib/motion-presets"
import { Button } from "@/components/ui/button"

export function EmergencyBanner() {
  return (
    <section className="shell-x section-y-tight pb-0 pt-0 md:pb-4">
      <motion.div
        {...fadeScale}
        className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-brand-red via-brand-red to-brand-blue p-px shadow-[0_32px_90px_-44px_rgb(160_40_40_/_55%)] md:rounded-[2.125rem]"
      >
        <div className="relative flex flex-col gap-9 rounded-[calc(2rem-1px)] bg-[color-mix(in_oklab,var(--background),transparent_4%)] px-7 py-10 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between md:gap-10 md:rounded-[calc(2.125rem-1px)] md:px-11 md:py-12">
          <div className="flex gap-5">
            <span className="relative flex size-[3.65rem] shrink-0 items-center justify-center rounded-[1.125rem] bg-brand-yellow/92 text-brand-ink shadow-xl ring-4 ring-[color-mix(in_oklab,white_35%,transparent)]">
              <AlarmClock className="size-8" aria-hidden strokeWidth={1.65} />
            </span>
            <div className="min-w-0 space-y-3 pt-0.5">
              <p className="font-heading max-w-[22ch] text-[clamp(1.35rem,3.2vw,1.85rem)] font-semibold leading-snug tracking-tight text-brand-ink">
                {emergencyBlurb.title}
              </p>
              <p className="max-w-xl text-[0.9rem] leading-relaxed tracking-tight text-muted-foreground">
                {emergencyBlurb.body}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-3 border-t border-border/55 pt-8 sm:w-64 sm:border-t-0 sm:pt-0 md:w-60">
            <Button
              nativeButton={false}
              render={<a href={getTelHref()} />}
              className="h-[3.125rem] rounded-[1.0625rem] bg-brand-red text-[0.9375rem] font-semibold text-white shadow-lg shadow-brand-red/35 hover:bg-brand-red/[0.94]"
              size="lg"
            >
              <PhoneCall className="size-4" aria-hidden strokeWidth={2} />
              Speak with triage
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/contact" />}
              variant="outline"
              className="h-11 rounded-xl border-border/80 font-semibold shadow-sm"
            >
              Location & timings
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
