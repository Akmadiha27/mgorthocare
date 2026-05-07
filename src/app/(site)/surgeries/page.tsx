import type { Metadata } from "next"
import Link from "next/link"

import { InnerPageHeader } from "@/components/marketing/inner-page-header"
import { surgeries } from "@/data/site"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Orthopaedic surgeries",
  description:
    "Joint replacement, arthroscopy, spine, trauma fixation, and more—planned with disciplined pre-operative education.",
}

export default function SurgeriesPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="Surgical excellence"
        title="Procedure portfolio"
        subtitle="Detailed consenting, pragmatic implant discussions, and recovery scorecards—not rushed decisions."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-2xl text-muted-foreground">
            Every pathway below is customised after diagnostics, anesthesia review,
            and medical fitness—no templated promises.
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/appointment" />}
            className="rounded-xl bg-brand-red text-white hover:bg-brand-red/90"
          >
            Surgical consult
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {surgeries.map((s) => (
            <Card
              key={s.name}
              className="glass-panel border-border/60 shadow-xl"
            >
              <CardHeader>
                <CardTitle className="font-heading text-2xl">{s.name}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {s.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 text-sm text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">
                    Stay guidance:{" "}
                  </span>
                  {s.duration}
                </p>
                <p>
                  <span className="font-semibold text-foreground">
                    Recovery lens:{" "}
                  </span>
                  {s.recovery}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}
