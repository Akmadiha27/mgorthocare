"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { faq } from "@/data/site"
import { SectionHeader } from "@/components/marketing/section-header"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

export function FAQSection({
  eyebrow,
  title,
}: {
  eyebrow?: string
  title?: string
}) {
  return (
    <section className="shell-x section-y pb-4 md:pb-6">
      <SectionHeader
        layout="center"
        eyebrow={eyebrow ?? "FAQ"}
        title={title ?? "Straight answers before you walk in"}
        eyebrowTone="red"
        description="Common questions from first-time patients and families arranging travel from other districts."
      />

      <div className="mx-auto max-w-4xl">
        <Accordion
          multiple={false}
          className="divide-y divide-border/60 overflow-hidden rounded-[1.75rem] border border-border/60 bg-background/90 shadow-[0_40px_120px_-60px_rgb(15_43_92_/_25%)] backdrop-blur-xl"
        >
          {faq.map((item, i) => (
            <AccordionItem value={`faq-${i}`} key={item.q} className="border-none px-3 sm:px-8">
              <AccordionTrigger className="py-6 text-left text-[0.9575rem] font-semibold tracking-tight hover:no-underline md:text-[1rem]">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-[0.9rem] leading-relaxed tracking-tight text-muted-foreground md:text-[0.925rem] md:leading-7">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-border/40 pt-10 text-center">
          <p className="max-w-md text-[0.8975rem] tracking-tight text-muted-foreground md:text-[0.92rem]">
            Still deciding? Request a call-back with your scan summary—we reply during clinic hours.
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/appointment" />}
            size="lg"
            className="h-11 rounded-xl px-8 font-semibold shadow-lg shadow-primary/25 md:h-[2.75rem]"
          >
            Continue to booking
            <ArrowRight className="size-4" aria-hidden strokeWidth={2} />
          </Button>
        </div>
      </div>
    </section>
  )
}
