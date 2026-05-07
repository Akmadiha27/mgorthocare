"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Clock, ExternalLink, MapPinned } from "lucide-react"

import { locations } from "@/data/site"
import { SectionHeader } from "@/components/marketing/section-header"
import { easeOutExpo } from "@/lib/motion-presets"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

function MapFrame({ src, title }: { src: string; title: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[1.225rem] border border-border/60 bg-muted shadow-inner ring-1 ring-black/[0.03]">
      <iframe
        title={title}
        src={src}
        className="absolute inset-0 h-full w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}

export function TimingsMaps() {
  return (
    <section className="shell-x section-y">
      <SectionHeader
        eyebrow="Visit us"
        eyebrowTone="blue"
        title="Old Malakpet access point. Coordinated schedule."
        description="Call ahead for acute needs—Tuesdays and Sundays book quickly. We’ll signal honest wait expectations."
        aside={
          <Button
            nativeButton={false}
            render={<Link href="/contact" />}
            variant="outline"
            size="lg"
            className="h-11 rounded-xl border-border/85 font-semibold shadow-sm md:h-[2.75rem]"
          >
            Parking & directions
            <ExternalLink className="size-4" aria-hidden strokeWidth={2} />
          </Button>
        }
      />

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-9">
        {locations.map((loc, idx) => (
          <motion.div
            key={loc.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{ duration: 0.55, delay: idx * 0.08, ease: easeOutExpo }}
          >
            <Card className="glass-panel h-full overflow-hidden rounded-[1.625rem] border-border/55 shadow-2xl ring-1 ring-brand-blue/[0.05]">
              <CardHeader className="space-y-2.5 border-b border-border/40 bg-muted/20 px-8 pb-8 pt-9">
                <CardTitle className="font-heading flex items-center gap-2.5 text-[1.275rem] font-semibold tracking-tight">
                  <MapPinned className="size-[1.425rem] text-brand-red" aria-hidden strokeWidth={1.7} />
                  {loc.label}
                </CardTitle>
                <CardDescription className="text-[0.9rem] leading-relaxed tracking-tight">
                  {loc.address}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8 px-8 py-9">
                <MapFrame
                  src={loc.mapEmbedSrc ?? `https://www.google.com/maps?q=${encodeURIComponent(loc.mapQuery)}&output=embed`}
                  title={loc.label}
                />
                <div className="flex gap-4 rounded-[1.25rem] bg-muted/55 p-5 ring-1 ring-border/35">
                  <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden strokeWidth={1.85} />
                  <ul className="space-y-2.5 text-[0.8725rem] font-medium leading-snug tracking-tight text-muted-foreground">
                    {loc.hours.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
                <Button
                  nativeButton={false}
                  variant="outline"
                  className="h-11 w-full rounded-xl border-border/80 font-semibold shadow-sm"
                  render={
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        loc.address
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    />
                  }
                >
                  Open in Google Maps
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
