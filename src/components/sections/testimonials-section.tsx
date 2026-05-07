"use client"

import { motion } from "framer-motion"
import { Quote, Star } from "lucide-react"

import { testimonials } from "@/data/site"
import { SectionHeader } from "@/components/marketing/section-header"
import { easeOutExpo } from "@/lib/motion-presets"
import { Card, CardContent } from "@/components/ui/card"

export function TestimonialsSection({ embedded }: { embedded?: boolean }) {
  return (
    <section
      className={
        embedded
          ? ""
          : "border-y border-border/45 bg-muted/18 section-y"
      }
      aria-label="Patient testimonials"
    >
      <div className="shell-x space-y-12 md:space-y-14">
        {!embedded ? (
          <SectionHeader
            eyebrow="Voices from the clinic"
            eyebrowTone="red"
            title="Recoveries grounded in clarity and follow-through."
            description="Quotes anonymised or role-labelled for privacy—they reflect recurrent themes families share at discharge."
          />
        ) : null}
        {!embedded ? (
          <div className="glass-panel-subtle flex flex-wrap items-center gap-3 rounded-2xl px-5 py-4 text-sm md:gap-4 md:px-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-yellow/35 bg-brand-yellow/20 px-3 py-1 text-[0.725rem] font-semibold uppercase tracking-[0.18em] text-brand-ink">
              5-star experience
            </span>
            <p className="text-[0.875rem] text-muted-foreground">
              Families consistently highlight clear explanations, timely follow-up, and confident operative planning.
            </p>
          </div>
        ) : null}

        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: easeOutExpo }}
            >
              <Card className="glass-panel flex h-full flex-col rounded-[1.625rem] border-border/55 shadow-xl transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-[0_34px_78px_-52px_rgb(15_43_92_/_45%)]">
                <CardContent className="flex flex-1 flex-col gap-5 p-8 md:p-9">
                  <Quote
                    className="size-[2.6rem] text-brand-yellow/[0.88]"
                    aria-hidden
                    strokeWidth={1.15}
                  />
                  <div className="flex gap-[3px]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-[0.9975rem] fill-brand-yellow text-brand-yellow"
                        aria-hidden
                      />
                    ))}
                  </div>
                  <p className="flex-1 text-[0.8925rem] leading-relaxed tracking-tight text-muted-foreground md:text-[0.913rem] md:leading-7">
                    “{t.quote}”
                  </p>
                  <div className="border-t border-border/55 pt-5">
                    <p className="font-semibold tracking-tight">{t.name}</p>
                    <p className="mt-1 text-[0.75rem] font-medium uppercase tracking-wide text-muted-foreground">
                      {t.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
