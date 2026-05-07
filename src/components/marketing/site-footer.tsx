import Link from "next/link"
import { Award, ChevronRight, Mail, MapPin, Phone } from "lucide-react"

import { clinic, locations } from "@/data/site"
import { mainNav } from "@/config/nav"
import { getTelHref } from "@/lib/env"

const trustSignals = [
  "Consultant-first decisions",
  "Transparent imaging dialogue",
  "Evening clinics in Old Malakpet",
] as const

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-gradient-to-b from-background via-muted/30 to-muted/45">
      <div className="shell-x grid gap-14 py-14 md:grid-cols-2 md:gap-16 md:py-20 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-6">
          <div className="flex items-start gap-3">
            <span className="flex h-[3rem] w-[3rem] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-red text-[0.9rem] font-bold tracking-tight text-white shadow-lg ring-2 ring-white/15">
              MG
            </span>
            <div className="min-w-0 space-y-1">
              <p className="font-heading text-lg font-semibold tracking-tight text-foreground">
                {clinic.fullName}
              </p>
              <p className="text-sm font-medium text-muted-foreground">{clinic.city}</p>
            </div>
          </div>

          <p className="max-w-md text-[0.925rem] leading-relaxed tracking-tight text-muted-foreground md:text-[0.96875rem] md:leading-7">
            {clinic.tagline}{" "}
            <Link
              href={clinic.urls.website}
              className="font-semibold text-primary underline-offset-[5px] transition hover:text-primary/85 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              {clinic.urls.website.replace(/^https?:\/\//, "")}
            </Link>
          </p>

          <ul className="flex flex-col gap-2.5 pt-1" aria-label="Trust signals">
            {trustSignals.map((line) => (
              <li
                key={line}
                className="glass-panel-subtle inline-flex items-center gap-3 self-start rounded-2xl border border-border/50 px-4 py-3 text-[0.8rem] font-semibold tracking-tight text-brand-ink"
              >
                <Award className="size-5 shrink-0 text-brand-blue" aria-hidden strokeWidth={1.5} />
                {line}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={getTelHref()}
              className="focus-ring-brand inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-[0.9rem] font-semibold tracking-tight text-primary-foreground shadow-[0_16px_40px_-24px_rgb(15_43_92_/_55%)] transition hover:bg-primary/[0.92]"
            >
              <Phone className="size-[1.0625rem]" aria-hidden />
              Call clinic
            </a>
            <Link
              href="/appointment"
              className="focus-ring-brand inline-flex h-11 items-center gap-1.5 rounded-full border border-border/90 bg-background/90 px-6 text-[0.9rem] font-semibold tracking-tight shadow-sm backdrop-blur-sm transition hover:border-primary/30 hover:bg-background"
            >
              Book visit
              <ChevronRight className="size-4 opacity-85" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-6 lg:gap-14">
          <div>
            <p className="font-heading mb-5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-brand-red">
              Navigate
            </p>
            <ul className="space-y-2.5">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    className="group inline-flex items-center gap-1 text-[0.9rem] font-medium tracking-tight text-muted-foreground transition hover:text-foreground"
                    href={item.href}
                  >
                    <ChevronRight
                      className="size-[0.7rem] translate-x-[-2px] opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden
                    />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <div>
              <p className="font-heading mb-5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-brand-blue/95">
                Contact
              </p>
              <a
                href={`mailto:${clinic.email}`}
                className="inline-flex items-center gap-2.5 text-[0.925rem] font-semibold tracking-tight text-foreground underline-offset-[5px] transition hover:text-primary hover:underline"
              >
                <Mail className="size-[1.0625rem] text-primary" aria-hidden strokeWidth={1.85} />
                {clinic.email}
              </a>
            </div>
            <div className="space-y-6">
              {locations.map((loc) => (
                <div key={loc.id}>
                  <p className="mb-2 inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-brand-red">
                    <MapPin className="size-3.5" aria-hidden />
                    {loc.label}
                  </p>
                  <p className="text-[0.8rem] leading-relaxed tracking-tight text-muted-foreground">
                    {loc.address}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border/70 bg-muted/35">
        <div className="shell-x flex flex-col gap-3 py-8 text-[0.6875rem] leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:text-[0.72rem]">
          <p className="font-medium tracking-wide">
            © {new Date().getFullYear()} {clinic.fullName}. All rights reserved.
          </p>
          <p className="max-w-xl opacity-95">
            Informational website — not a substitute for in-person medical advice.
            Emergency? Visit the nearest hospital emergency department.
          </p>
        </div>
      </div>
    </footer>
  )
}
