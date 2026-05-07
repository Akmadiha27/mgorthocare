import type { LucideIcon } from "lucide-react"
import {
  Activity,
  Bone,
  Dumbbell,
  HeartPulse,
  PersonStanding,
  Scan,
  Siren,
  StretchHorizontal,
} from "lucide-react"

const iconMap = {
  Bone,
  Activity,
  Scan,
  Siren,
  StretchHorizontal,
  PersonStanding,
  Dumbbell,
  HeartPulse,
} as const

export type SpecialtyIconName = keyof typeof iconMap

export function SpecialtyIcon({
  name,
  className,
}: {
  name: SpecialtyIconName
  className?: string
}) {
  const Icon = iconMap[name] as LucideIcon
  return <Icon className={className} aria-hidden />
}
