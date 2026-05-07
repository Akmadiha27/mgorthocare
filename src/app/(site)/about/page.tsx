import type { Metadata } from "next"
import Link from "next/link"
import { GraduationCap, Shield } from "lucide-react"

import { AnimatedStats } from "@/components/sections/animated-stats"
import { InnerPageHeader } from "@/components/marketing/inner-page-header"
import { doctor } from "@/data/site"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About Dr Tanzeel Munawar",
  description: `${doctor.title} credentials, philosophy, and training background.`,
}

export default function AboutPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="Clinical leadership"
        title="Doctor profile & philosophy"
        subtitle={`${doctor.title} practising evidence-led orthopaedic care across trauma, joints, arthroscopy, and spine counselling.`}
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <article className="glass-panel space-y-6 rounded-[2rem] border border-border/70 p-8 lg:p-10">
            <header>
              <h2 className="font-heading text-3xl font-bold">{doctor.name}</h2>
              <p className="mt-2 text-primary font-medium">{doctor.title}</p>
            </header>
            <div className="flex flex-wrap gap-2">
              {doctor.credentials.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1 rounded-full bg-brand-yellow/25 px-3 py-1 text-xs font-semibold text-brand-ink"
                >
                  <GraduationCap className="size-3.5 text-brand-blue" />
                  {c}
                </span>
              ))}
            </div>
            <p className="text-base leading-relaxed text-muted-foreground">
              {doctor.bio}
            </p>
            <Separator />
            <section aria-labelledby="highlights">
              <h3
                id="highlights"
                className="font-heading text-xl font-semibold"
              >
                Clinical promise
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {doctor.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <Shield className="mt-0.5 size-4 shrink-0 text-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            </section>
            <div className="flex flex-wrap gap-3">
              <Button
                nativeButton={false}
                render={<Link href="/appointment" />}
                className="rounded-xl bg-brand-red text-white hover:bg-brand-red/90"
              >
                Book appointment
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/treatments" />}
                variant="outline"
                className="rounded-xl"
              >
                View treatments
              </Button>
            </div>
          </article>

          <div className="space-y-6">
            <Card className="border-border/80 shadow-lg">
              <CardHeader>
                <CardTitle className="font-heading text-xl">
                  Certifications
                </CardTitle>
                <CardDescription>Verified training milestones</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {doctor.certifications.map((c) => (
                  <div
                    key={c}
                    className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 text-sm font-medium"
                  >
                    {c}
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card className="border-primary/20 bg-primary text-primary-foreground shadow-xl">
              <CardHeader>
                <CardTitle className="font-heading text-xl text-primary-foreground">
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-primary-foreground/85 text-sm leading-relaxed">
                {doctor.achievements.map((a) => (
                  <p key={a}>• {a}</p>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <AnimatedStats className="pb-16" />
    </>
  )
}
