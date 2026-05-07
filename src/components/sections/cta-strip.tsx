"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, MessageCircle } from "lucide-react"

import { getWhatsAppHref } from "@/lib/env"
import { easeOutExpo } from "@/lib/motion-presets"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function CTAStrip({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "shell-x section-y-tight pt-2 pb-[clamp(4rem,10vw,7rem)] md:pt-0",
        className ?? ""
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.58, ease: easeOutExpo }}
        className="glass-panel relative overflow-hidden rounded-[2rem] border border-primary/35 bg-gradient-to-br from-primary via-primary to-brand-blue px-[clamp(1.65rem,5vw,3.25rem)] py-[clamp(2.55rem,6vw,3.45rem)] shadow-[0_44px_120px_-56px_rgb(15_43_92_/_50%)] md:rounded-[2.25rem]"
      >
        <div className="pointer-events-none absolute -right-36 top-[-40%] h-[22rem] w-[22rem] rounded-full bg-brand-yellow/16 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -left-32 bottom-[-45%] h-[18rem] w-[18rem] rounded-full bg-white/8 blur-3xl" aria-hidden />

        <div className="relative flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="max-w-2xl space-y-5">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-primary-foreground/[0.82]">
              Same-day peace of mind
            </p>
            <p className="font-heading premium-heading text-[clamp(1.85rem,4.2vw,2.7rem)] font-semibold leading-[1.06] text-primary-foreground">
              Painful nights rarely wait for paperwork.
            </p>
            <p className="max-w-xl text-[1.01rem] leading-relaxed tracking-tight text-primary-foreground/[0.9]">
              Book a structured visit, or message on WhatsApp with your brief
              symptom story—the team triages and suggests the fastest safe next
              step.
            </p>
            <p className="inline-flex w-fit rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-primary-foreground/90">
              Fast slots available this week
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:flex-row sm:items-center md:w-auto md:flex-col md:items-stretch">
            <Button
              nativeButton={false}
              render={<Link href="/appointment" />}
              variant="outline"
              className="inline-flex h-[3.0625rem] min-w-[13.5rem] items-center justify-center rounded-2xl border-white/60 bg-primary-foreground/[0.97] text-[0.95rem] font-semibold text-primary shadow-xl transition hover:-translate-y-px hover:bg-white"
            >
              Schedule consult
              <ArrowRight className="size-4" aria-hidden strokeWidth={2} />
            </Button>
            <Button
              nativeButton={false}
              render={
                <a
                  href={getWhatsAppHref(
                    "Hello, I need help with an orthopaedic concern and would like guidance on the next step."
                  )}
                  target="_blank"
                  rel="noreferrer noopener"
                />
              }
              variant="outline"
              className="h-[3.0625rem] min-w-[13.5rem] rounded-2xl border-white/45 bg-transparent text-[0.95rem] font-semibold text-primary-foreground backdrop-blur-[2px] transition hover:-translate-y-px hover:border-white/72 hover:bg-white/12 hover:text-white"
            >
              <MessageCircle className="size-4 text-[0.925rem]" aria-hidden strokeWidth={2} />
              WhatsApp triage
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
