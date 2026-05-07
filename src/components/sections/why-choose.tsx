"use client"

import { motion } from "framer-motion"
import { Brain, HeartHandshake, Microscope, Timer } from "lucide-react"

import { SectionHeader } from "@/components/marketing/section-header"
import { easeOutExpo } from "@/lib/motion-presets"

const reasons = [
  {
    title: "Consultant continuity",
    body: "Planning, surgery where indicated, and follow-up stay anchored to the same consultant.",
    icon: HeartHandshake,
  },
  {
    title: "Imaging literacy",
    body: "Scans unpacked in calm language—with space for alternatives and timelines.",
    icon: Microscope,
  },
  {
    title: "Time-respecting clinics",
    body: "Evening access in Old Malakpet with appointment-led flow and humane waiting.",
    icon: Timer,
  },
  {
    title: "Rehab-aware protocols",
    body: "Motion milestones and physio partners sequenced to your goals, not a generic sheet.",
    icon: Brain,
  },
] as const

export function WhyChoose() {
  return (
    <section className="shell-x section-y">
      <SectionHeader
        eyebrow="Why families choose us"
        eyebrowTone="red"
        title="Hospital-grade rigour. Neighbourhood warmth."
        description="The polish you expect from leading healthcare brands—without losing the human conversations that build trust."
      />

      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {reasons.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ delay: idx * 0.06, duration: 0.52, ease: easeOutExpo }}
            className="glass-panel group flex gap-5 rounded-[1.75rem] border-border/50 p-7 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_28px_60px_-44px_rgb(15_43_92_/_38%)] md:p-8"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-[1.05rem] bg-gradient-to-br from-primary/16 to-brand-red/[0.08] text-primary shadow-inner ring-1 ring-brand-blue/[0.08]">
              <item.icon className="size-6" aria-hidden strokeWidth={1.65} />
            </span>
            <div className="min-w-0 space-y-2.5">
              <h3 className="font-heading text-[1.08rem] font-semibold leading-snug tracking-tight">
                {item.title}
              </h3>
              <p className="text-[0.875rem] leading-relaxed tracking-tight text-muted-foreground">
                {item.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
