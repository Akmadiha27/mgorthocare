"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"

import { surgeries, treatments } from "@/data/site"
import { SectionHeader } from "@/components/marketing/section-header"
import { easeOutExpo } from "@/lib/motion-presets"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function TreatmentShowcase() {
  return (
    <section className="border-t border-border/45 bg-background/80 section-y backdrop-blur-[2px]">
      <div className="shell-x space-y-12 md:space-y-14">
        <SectionHeader
          eyebrow="Treatments & surgery"
          eyebrowTone="blue"
          title="End-to-end orthopaedic programmes, sequenced thoughtfully."
          description="Conservative care when safest, operative excellence when anatomy demands it—all after shared decision-making."
          aside={
            <Button
              nativeButton={false}
              render={<Link href="/surgeries" />}
              variant="outline"
              className="h-11 rounded-xl border-border/85 px-6 font-semibold shadow-sm md:h-[2.75rem]"
              size="lg"
            >
              Explore surgeries
              <ChevronRight className="size-4" aria-hidden strokeWidth={2} />
            </Button>
          }
        />

        <div className="grid gap-7 lg:grid-cols-2 lg:gap-8 xl:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
          >
            <Card className="h-full overflow-hidden rounded-[1.625rem] border-border/55 shadow-[0_32px_80px_-52px_rgb(15_43_92_/_5)] backdrop-blur-sm">
              <CardHeader className="space-y-4 border-b border-border/40 bg-muted/[0.4] pb-8 pt-9 px-9">
                <Badge
                  variant="secondary"
                  className="w-fit rounded-full bg-brand-yellow/38 px-3 py-1 font-semibold tracking-wide"
                >
                  Non-surgical & clinical
                </Badge>
                <CardTitle className="font-heading text-[1.4125rem] font-semibold leading-snug tracking-tight sm:text-[1.5rem]">
                  Treatments that keep you moving
                </CardTitle>
                <CardDescription className="text-[0.9rem] leading-relaxed tracking-tight">
                  Day-to-day programmes for pain modulation, neuromuscular control,
                  and resilient function—before escalating.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 px-9 py-9">
                {treatments.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-[1.225rem] border border-border/55 bg-muted/15 p-[1.15rem]"
                  >
                    <p className="font-semibold tracking-tight text-foreground">
                      {t.name}
                    </p>
                    <p className="mt-2 text-[0.875rem] leading-relaxed tracking-tight text-muted-foreground">
                      {t.detail}
                    </p>
                  </div>
                ))}
                <Link
                  href="/treatments"
                  className="inline-flex items-center gap-1 pt-3 text-[0.9rem] font-semibold tracking-tight text-primary underline-offset-[5px] hover:text-primary/[0.9] hover:underline"
                >
                  Full treatments catalogue
                  <ChevronRight className="size-4" aria-hidden />
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.55, delay: 0.06, ease: easeOutExpo }}
          >
            <Card className="glass-panel flex h-full flex-col rounded-[1.625rem] border-border/55 shadow-xl">
              <CardHeader className="space-y-4 px-9 pt-9">
                <Badge className="w-fit rounded-full bg-primary px-4 py-1 font-semibold tracking-wide text-primary-foreground shadow-sm">
                  Surgical cohorts
                </Badge>
                <CardTitle className="font-heading text-[1.4125rem] font-semibold leading-snug tracking-tight sm:text-[1.5rem]">
                  Signature surgical pathways
                </CardTitle>
                <CardDescription className="text-[0.9rem] leading-relaxed tracking-tight">
                  Listed approaches are illustrative—plans are sculpted after investigations.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col space-y-6 px-9 pb-9 pt-6">
                {surgeries.slice(0, 4).map((s) => (
                  <div
                    key={s.name}
                    className="border-b border-border/50 pb-[1.15rem] last:border-0 last:pb-0"
                  >
                    <p className="font-heading text-[1.0625rem] font-semibold tracking-tight">
                      {s.name}
                    </p>
                    <p className="mt-2 text-[0.875rem] leading-relaxed tracking-tight text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
