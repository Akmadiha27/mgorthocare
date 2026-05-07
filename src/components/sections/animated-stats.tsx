"use client"

import { useEffect, useRef, useState } from "react"
import { animate, useInView } from "framer-motion"
import { Users2, ClipboardCheck, Hospital, BadgeCheck } from "lucide-react"

import { stats } from "@/data/site"
import { cn } from "@/lib/utils"

const statIcons = [Users2, ClipboardCheck, Hospital, BadgeCheck]

function StatValue({
  value,
  suffix,
  className,
}: {
  value: number
  suffix: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.45,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} className={cn("tabular-nums tracking-tight", className)}>
      {display}
      {suffix}
    </span>
  )
}

export function AnimatedStats({ className }: { className?: string }) {
  return (
    <section
      className={cn("relative z-10", className)}
      aria-label="Clinic impact statistics"
    >
      <div className="shell-x">
        <div className="glass-panel grid gap-8 rounded-[1.75rem] p-8 shadow-2xl ring-1 ring-brand-blue/[0.07] sm:grid-cols-2 sm:p-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border/65 lg:p-12">
          {stats.map((item, idx) => {
            const Icon = statIcons[idx % statIcons.length]
            return (
              <div
                key={item.label}
                className="flex flex-col gap-4 text-center sm:text-left lg:px-6 lg:first:ps-3 lg:last:pe-3"
              >
                <div className="inline-flex size-11 items-center justify-center self-center rounded-2xl bg-gradient-to-br from-brand-blue/14 to-brand-red/14 text-brand-blue shadow-inner ring-1 ring-brand-blue/10 sm:self-start">
                  <Icon className="size-5 shrink-0" aria-hidden strokeWidth={1.75} />
                </div>
                <div className="space-y-1.5">
                  <p className="font-heading text-[clamp(1.875rem,3.8vw,2.5rem)] font-semibold leading-none tracking-tight text-primary md:text-[2.25rem]">
                    <StatValue value={item.value} suffix={item.suffix} />
                  </p>
                  <p className="max-w-[16rem] text-[0.8rem] font-medium leading-snug tracking-tight text-muted-foreground sm:max-w-none sm:text-[0.8375rem] sm:leading-normal">
                    {item.label}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
