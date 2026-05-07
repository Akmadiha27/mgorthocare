"use client"

import { motion } from "framer-motion"
import { BadgeCheck, Microscope, Stethoscope } from "lucide-react"

const items = [
  {
    icon: Stethoscope,
    title: "Consultant continuity",
    line: "Operative clarity from first consult",
  },
  {
    icon: Microscope,
    title: "Evidence-first planning",
    line: "Imaging explained without jargon",
  },
  {
    icon: BadgeCheck,
    title: "Hyderabad, neighbourhood pace",
    line: "Old Malakpet access · disciplined slots",
  },
] as const

export function TrustMicroBar() {
  return (
    <motion.ul
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      className="grid gap-3 sm:grid-cols-3 sm:gap-4"
      aria-label="Clinic assurance highlights"
    >
      {items.map((item) => (
        <li
          key={item.title}
          className="glass-panel-subtle flex gap-3 rounded-2xl p-4 sm:p-[1.05rem]"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/12 to-brand-red/12 text-brand-blue shadow-inner ring-1 ring-brand-blue/10">
            <item.icon className="size-5" aria-hidden strokeWidth={1.75} />
          </span>
          <div className="min-w-0 space-y-0.5 pt-0.5">
            <p className="text-sm font-semibold leading-tight tracking-tight text-foreground">
              {item.title}
            </p>
            <p className="text-xs leading-snug text-muted-foreground">
              {item.line}
            </p>
          </div>
        </li>
      ))}
    </motion.ul>
  )
}
