"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Award, CheckCircle2, GraduationCap } from "lucide-react"

import { doctor } from "@/data/site"
import { SectionHeader } from "@/components/marketing/section-header"
import { fadeUp } from "@/lib/motion-presets"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export function DoctorSpotlight() {
  return (
    <section className="shell-x section-y scroll-mt-20">
      <SectionHeader
        layout="stack"
        eyebrow="Your surgeon"
        eyebrowTone="red"
        title="A steady hand backed by tertiary training."
        description="Consultant-led pathways—every step explained with clarity, from imaging to recovery milestones."
      />

      <motion.div
        {...fadeUp}
        className="grid gap-10 lg:grid-cols-[1.12fr_minmax(0,0.88fr)] xl:gap-14"
      >
        <Card className="glass-panel overflow-hidden border-border/45 shadow-2xl ring-1 ring-brand-blue/[0.06]">
          <div className="relative aspect-[5/4] bg-muted lg:aspect-auto lg:min-h-[340px]">
            <Image
              src="/dr.tanzeel.png"
              alt="Dr. Mohd Tanzeel Munawar at MG Ortho Care"
              fill
              className="object-cover object-[center_15%]"
              sizes="(max-width: 1024px) 100vw, 56vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/72 via-transparent to-brand-red/22" />
          </div>
          <CardContent className="space-y-7 p-8 md:p-10 lg:p-11">
            <div className="space-y-2">
              <p className="font-heading text-[clamp(1.375rem,3vw,1.75rem)] font-semibold tracking-tight">
                {doctor.name}
              </p>
              <p className="text-[0.9375rem] font-semibold tracking-tight text-primary">
                {doctor.title}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {doctor.credentials.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-yellow/35 bg-brand-yellow/[0.16] px-3.5 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-brand-ink"
                >
                  <GraduationCap className="size-3.5 text-brand-blue" aria-hidden strokeWidth={2} />
                  {c}
                </span>
              ))}
            </div>
            <p className="text-[0.9375rem] leading-relaxed tracking-tight text-muted-foreground">
              {doctor.bio}
            </p>
            <Separator className="opacity-60" />
            <ul className="grid gap-3.5 sm:grid-cols-2">
              {doctor.highlights.map((line) => (
                <li
                  key={line}
                  className="flex gap-2.5 text-[0.875rem] leading-snug tracking-tight text-muted-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-[1.0625rem] shrink-0 text-primary" aria-hidden strokeWidth={2} />
                  {line}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter className="flex-wrap gap-3 border-t border-border/50 bg-muted/[0.35] p-8 md:px-11 md:pb-10 md:pt-8">
            <Button
              nativeButton={false}
              render={<Link href="/about" />}
              className="h-11 rounded-xl px-6 font-semibold shadow-sm"
              size="lg"
            >
              Full profile
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/appointment" />}
              variant="outline"
              className="h-11 rounded-xl px-6 font-semibold"
              size="lg"
            >
              Request callback
            </Button>
          </CardFooter>
        </Card>

        <div className="flex flex-col gap-5">
          <Card className="border-border/60 shadow-[0_28px_70px_-42px_rgb(15_43_92_/_45%)] backdrop-blur-md">
            <CardHeader className="space-y-3 pb-5">
              <CardTitle className="font-heading flex items-center gap-2.5 text-[1.225rem] font-semibold tracking-tight">
                <Award className="size-6 text-brand-red" aria-hidden strokeWidth={1.6} />
                Achievements & certifications
              </CardTitle>
              <p className="text-[0.8rem] leading-relaxed tracking-tight text-muted-foreground">
                Training and recognitions that underpin every clinical decision.
              </p>
            </CardHeader>
            <CardContent className="space-y-3 pb-8">
              {doctor.achievements.map((item) => (
                <div
                  key={item}
                  className="flex gap-3.5 rounded-[1.25rem] border border-border/55 bg-muted/25 p-[1.0625rem] text-[0.875rem] leading-relaxed tracking-tight text-muted-foreground"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-brand-blue to-brand-red" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-primary via-primary to-brand-blue px-8 py-9 text-primary-foreground shadow-[0_32px_70px_-38px_rgb(15_43_92_/_62%)] ring-1 ring-white/[0.14]">
            <div className="pointer-events-none absolute -right-24 -top-28 h-52 w-52 rounded-full bg-brand-yellow/18 blur-3xl" aria-hidden />
            <p className="font-heading relative text-[1.1875rem] font-semibold tracking-tight">
              Prefer to walk through imaging first?
            </p>
            <p className="relative mt-3 max-w-md text-[0.88rem] leading-relaxed tracking-tight text-primary-foreground/[0.9]">
              Bring prior reports—we translate findings into options, timelines,
              and recovery checkpoints before any commitment.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
