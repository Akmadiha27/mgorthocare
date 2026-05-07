"use client"

import Link from "next/link"
import { motion } from "framer-motion"

import { specializations } from "@/data/site"
import { SectionHeader } from "@/components/marketing/section-header"
import {
  SpecialtyIcon,
  type SpecialtyIconName,
} from "@/components/marketing/specialty-icon"
import { easeOutExpo } from "@/lib/motion-presets"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function SpecialtiesGrid() {
  return (
    <section
      id="specialties"
      className="border-y border-border/45 bg-muted/20 section-y scroll-mt-[5.5rem]"
      aria-labelledby="specialties-heading"
    >
      <div className="shell-x space-y-12 md:space-y-14 lg:space-y-16">
        <SectionHeader
          titleId="specialties-heading"
          eyebrow="Orthopaedic focus"
          eyebrowTone="blue"
          title="Care pathways anchored in how you move every day."
          description="Trauma urgency, elective joint optimisation, arthroscopic precision—plans stay collaborative and explicit."
          aside={
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 text-[0.9rem] font-semibold tracking-tight text-primary underline-offset-[5px] transition hover:text-primary/[0.88] hover:underline"
            >
              Browse treatments
              <span aria-hidden className="text-lg leading-none opacity-85">
                ↗
              </span>
            </Link>
          }
        />

        <div className="grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {specializations.map((item, idx) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: easeOutExpo }}
              className="h-full"
            >
              <Card className="glass-panel flex h-full flex-col border-border/50 transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_28px_60px_-40px_rgb(15_43_92_/_35%)]">
                <CardHeader className="space-y-4 p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-[1rem] bg-gradient-to-br from-primary/14 to-brand-red/[0.09] text-primary shadow-inner ring-1 ring-brand-blue/[0.1]">
                    <SpecialtyIcon
                      name={item.icon as SpecialtyIconName}
                      className="size-[1.3rem]"
                    />
                  </span>
                  <CardTitle className="font-heading pt-1 text-[1.05rem] font-semibold leading-snug tracking-tight md:text-[1.1rem]">
                    {item.name}
                  </CardTitle>
                  <CardDescription className="text-[0.875rem] leading-relaxed tracking-tight">
                    {item.blurb}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
