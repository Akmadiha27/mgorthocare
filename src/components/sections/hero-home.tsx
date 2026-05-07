"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import {
  ArrowRight,
  Calendar,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react"

import { clinic, doctor, phones } from "@/data/site"
import { TrustMicroBar } from "@/components/marketing/trust-micro-bar"
import { getAppointmentTelHref, getTelHref, getWhatsAppHref } from "@/lib/env"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

const easeCurve = [0.16, 1, 0.3, 1] as const

const heroImages = [
  {
    src: "/carousel/slide-1.png",
    alt: "Orthopaedic consultation and modern clinical care",
  },
  {
    src: "/carousel/slide-2.png",
    alt: "Patient rehabilitation and recovery guidance",
  },
  {
    src: "/carousel/slide-3.png",
    alt: "Modern hospital corridor and clinical environment",
  },
] as const

export function HeroHome() {
  const [api, setApi] = useState<CarouselApi | null>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    const id = window.setInterval(() => api.scrollNext(), 5200)
    return () => window.clearInterval(id)
  }, [api])

  useEffect(() => {
    if (!api) return
    const sync = () => setCurrent(api.selectedScrollSnap())
    sync()
    api.on("select", sync)
    api.on("reInit", sync)
    return () => {
      api.off("select", sync)
      api.off("reInit", sync)
    }
  }, [api])

  return (
    <section className="relative overflow-hidden border-b border-border/50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_60%_at_50%_-20%,color-mix(in_oklab,var(--color-brand-blue),transparent_92%),transparent),radial-gradient(circle_at_15%_30%,color-mix(in_oklab,var(--color-brand-blue),transparent_90%),transparent_50%),radial-gradient(circle_at_92%_8%,color-mix(in_oklab,var(--color-brand-red),transparent_91%),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-blue/25 to-transparent" />

      <div className="relative shell-x grid gap-12 pb-16 pt-[clamp(3.2rem,6.2vw,5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16 lg:pb-[clamp(4.5rem,7.2vw,6.25rem)] lg:pt-[clamp(3.8rem,7vw,5.5rem)]">
        <div className="space-y-10">
          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-5%" }}
            className="space-y-9"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: easeCurve }}
              className="flex flex-wrap items-center gap-2"
            >
              <Badge className="rounded-full border border-brand-yellow/55 bg-brand-yellow/22 px-3.5 py-1 text-[0.7rem] font-semibold tracking-wide text-brand-ink shadow-sm">
                Old Malakpet · Hyderabad
              </Badge>
              <Badge
                variant="outline"
                className="rounded-full border-primary/25 bg-primary/[0.06] text-[0.7rem] font-semibold tracking-wide shadow-sm"
              >
                Consultant-led orthopaedic care
              </Badge>
            </motion.div>

            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease: easeCurve }}
                className="font-heading premium-heading text-[clamp(2.45rem,5.5vw,4.15rem)] font-semibold leading-[1.02] text-foreground"
              >
                Stronger movement.{" "}
                <span className="text-gradient-brand">Calmer recovery.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: easeCurve, delay: 0.05 }}
                className="max-w-xl text-[1.06rem] leading-relaxed tracking-tight text-muted-foreground md:text-[1.16rem] md:leading-8"
              >
                {clinic.fullName} pairs advanced fracture, joint, and trauma
                expertise with the human pace of recovery—transparent plans,
                honest timelines.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: easeCurve, delay: 0.08 }}
              className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button
                nativeButton={false}
                render={<Link href="/appointment" />}
                size="lg"
                className="h-12 gap-2 rounded-2xl bg-brand-red px-7 text-base font-semibold text-white shadow-[0_24px_55px_-24px_rgb(207_54_54_/_58%)] transition hover:-translate-y-px hover:bg-brand-red/92 hover:shadow-[0_28px_65px_-24px_rgb(207_54_54_/_46%)] md:h-[3.25rem]"
              >
                <Calendar className="size-4" aria-hidden strokeWidth={2} />
                Book appointment
                <ArrowRight className="size-4" aria-hidden strokeWidth={2} />
              </Button>
              <Button
                nativeButton={false}
                render={<a href={getTelHref()} />}
                size="lg"
                variant="outline"
                className="h-12 rounded-2xl border-primary/25 bg-background/85 px-7 text-base font-semibold shadow-sm backdrop-blur-md transition hover:-translate-y-px hover:border-primary/35 hover:bg-background md:h-[3.25rem]"
              >
                <Phone className="size-4" aria-hidden strokeWidth={2} />
                Call {phones.primaryDisplay.replace("+91 ", "")}
              </Button>
              <Button
                nativeButton={false}
                render={<a href={getWhatsAppHref()} target="_blank" rel="noreferrer noopener" />}
                size="lg"
                variant="outline"
                className="h-12 rounded-2xl border-[#128C7E]/35 bg-[#128C7E]/[0.06] px-7 text-base font-semibold text-[#0d6f64] transition hover:-translate-y-px hover:bg-[#128C7E]/10 sm:min-w-0 md:h-[3.25rem]"
              >
                <MessageCircle className="size-4" aria-hidden strokeWidth={2} />
                WhatsApp
              </Button>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
              <div className="glass-panel flex gap-3 rounded-2xl p-5">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.85} aria-hidden />
                <div className="space-y-1">
                  <p className="text-sm font-semibold tracking-tight">
                    Led by {doctor.name}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {doctor.title} ·{" "}
                    {doctor.credentials.slice(0, 2).join(" · ")}
                  </p>
                </div>
              </div>
              <div className="glass-panel flex gap-3 rounded-2xl p-5">
                <Phone className="mt-0.5 size-5 shrink-0 text-brand-red" strokeWidth={1.85} aria-hidden />
                <div className="space-y-1">
                  <p className="text-sm font-semibold tracking-tight">
                    Appointment desk
                  </p>
                  <a
                    className="text-xs font-medium text-primary underline-offset-4 transition hover:text-primary/90 hover:underline"
                    href={getAppointmentTelHref()}
                  >
                    Tap to call the booking line
                  </a>
                </div>
              </div>
            </div>

            <TrustMicroBar />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeCurve }}
          className="relative lg:-mt-4"
        >
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-3 shadow-2xl ring-1 ring-brand-blue/[0.08] lg:rounded-[2.25rem]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.625rem] bg-muted lg:aspect-[10/11] xl:aspect-[10/11]">
              <Carousel
                setApi={setApi}
                opts={{ loop: true }}
                className="absolute inset-0"
              >
                <CarouselContent className="h-full">
                  {heroImages.map((img, idx) => (
                    <CarouselItem key={img.src} className="pl-0 h-full">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={1400}
                        height={1600}
                        className="h-full w-full object-cover"
                        sizes="(max-width: 1024px) 100vw, 44vw"
                        priority={idx === 0}
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-3 top-1/2 z-20 -translate-y-1/2 border-white/45 bg-white/85 shadow-md backdrop-blur" />
                <CarouselNext className="right-3 top-1/2 z-20 -translate-y-1/2 border-white/45 bg-white/85 shadow-md backdrop-blur" />
              </Carousel>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/84 via-brand-blue/[0.14] to-transparent" />
              <div className="absolute inset-x-0 bottom-24 z-20 flex justify-center gap-2">
                {heroImages.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    aria-label={`Go to hero slide ${idx + 1}`}
                    onClick={() => api?.scrollTo(idx)}
                    className={cn(
                      "h-1.5 w-5 rounded-full transition",
                      current === idx ? "bg-white" : "bg-white/45 hover:bg-white/70"
                    )}
                  />
                ))}
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/40 bg-[color-mix(in_oklab,white_88%,transparent)] p-5 text-sm shadow-[0_28px_60px_-32px_rgb(15_43_92_/_6)] backdrop-blur-xl">
                <p className="font-heading text-base font-semibold tracking-tight text-brand-ink">
                  Joint · Spine · Trauma pathways
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Evidence-based milestones, rehabilitative sequencing, partner
                  physio introductions when indicated.
                </p>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-8 -bottom-10 hidden h-40 w-40 rounded-full bg-brand-yellow/38 blur-[3rem] lg:block" />
          <div className="pointer-events-none absolute -left-10 top-24 hidden h-28 w-28 rounded-full bg-brand-blue/[0.28] blur-[2.5rem] lg:block" />
        </motion.div>
      </div>
    </section>
  )
}
