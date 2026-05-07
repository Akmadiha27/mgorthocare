import type { Metadata } from "next"

import { InnerPageHeader } from "@/components/marketing/inner-page-header"
import { EmergencyBanner } from "@/components/sections/emergency-banner"
import { TimingsMaps } from "@/components/sections/timings-maps"
import { clinic, phones } from "@/data/site"
import { getTelHref } from "@/lib/env"

export const metadata: Metadata = {
  title: "Contact & locations",
  description: `${clinic.fullName} in Old Malakpet, Hyderabad — call ${phones.primaryDisplay}.`,
}

export default function ContactPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="Contact"
        title="Old Malakpet clinic, one helpline ethos"
        subtitle="Evening-heavy access in Malakpet with disciplined appointment scheduling."
      />
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] border border-border/70 bg-muted/30 p-8 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-xl font-semibold">Phone routing</h2>
            <p className="mt-4 text-muted-foreground">
              Primary line: {" "}
              <a className="font-semibold text-primary underline" href={getTelHref()}>
                {phones.primaryDisplay}
              </a>
            </p>
            <p className="mt-2 text-muted-foreground">
              Appointment desk: {" "}
              <span className="font-semibold text-foreground">
                {phones.appointmentDisplay}
              </span>
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold">Email & web</h2>
            <p className="mt-4 text-muted-foreground">
              <a className="font-semibold text-primary underline" href={`mailto:${clinic.email}`}>
                {clinic.email}
              </a>
            </p>
            <p className="mt-2">
              <a
                href={clinic.urls.website}
                className="text-sm font-semibold text-primary underline"
                target="_blank"
                rel="noreferrer"
              >
                {clinic.urls.website}
              </a>
            </p>
          </div>
        </div>
      </section>
      <EmergencyBanner />
      <TimingsMaps />
    </>
  )
}
