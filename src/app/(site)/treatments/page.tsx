import type { Metadata } from "next"

import {
  SpecialtyIcon,
  type SpecialtyIconName,
} from "@/components/marketing/specialty-icon"
import { InnerPageHeader } from "@/components/marketing/inner-page-header"
import { specializations, treatments } from "@/data/site"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Treatments & programmes",
  description:
    "Non-surgical and clinical pathways for fractures, arthritis, sports injuries, and recovery support.",
}

export default function TreatmentsPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="Treatments"
        title="Programs that prioritise clarity & motion"
        subtitle="From structured fracture care to tailored arthritis management—we guide you phase by phase."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-heading mb-8 text-2xl font-bold">
          Orthopaedic specialties
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specializations.map((s) => (
            <Card
              key={s.slug}
              className="glass-panel border-border/60 shadow-lg"
            >
              <CardHeader>
                <span className="mb-4 inline-flex size-11 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                  <SpecialtyIcon
                    name={s.icon as SpecialtyIconName}
                    className="size-5"
                  />
                </span>
                <CardTitle className="font-heading text-xl">{s.name}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {s.blurb}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <h2 className="font-heading mb-8 mt-16 text-2xl font-bold">
          Clinical pathways
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {treatments.map((t) => (
            <article
              key={t.name}
              className="rounded-3xl border border-border/70 bg-muted/40 p-6"
            >
              <h3 className="font-heading text-lg font-semibold">{t.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{t.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
