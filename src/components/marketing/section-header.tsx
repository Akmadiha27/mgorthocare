import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function SectionHeader({
  eyebrow,
  title,
  description,
  aside,
  layout = "split",
  className,
  eyebrowTone = "red",
  titleId,
}: {
  eyebrow: string
  title: string
  description?: string
  aside?: ReactNode
  layout?: "split" | "center" | "stack"
  className?: string
  eyebrowTone?: "red" | "blue"
  titleId?: string
}) {
  const eyebrowCls =
    eyebrowTone === "blue"
      ? "text-brand-blue/95"
      : "text-brand-red/95"

  if (layout === "center") {
    return (
      <div className={cn("mx-auto mb-14 max-w-3xl space-y-5 text-center md:mb-[4.75rem]", className)}>
        <p
          className={cn(
            "text-[0.6875rem] font-semibold uppercase tracking-[0.26em]",
            eyebrowCls
          )}
        >
          {eyebrow}
        </p>
        <h2
          id={titleId}
          className="font-heading premium-heading text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.1] text-foreground"
        >
          {title}
        </h2>
        {description ? (
          <p className="text-[1rem] leading-relaxed text-muted-foreground md:text-[1.08rem] md:leading-8">
            {description}
          </p>
        ) : null}
      </div>
    )
  }

  if (layout === "stack") {
    return (
      <div className={cn("mb-14 max-w-3xl space-y-5 md:mb-[4.75rem]", className)}>
        <p
          className={cn(
            "text-[0.6875rem] font-semibold uppercase tracking-[0.26em]",
            eyebrowCls
          )}
        >
          {eyebrow}
        </p>
        <h2
          id={titleId}
          className="font-heading premium-heading text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.1] text-foreground"
        >
          {title}
        </h2>
        {description ? (
          <p className="max-w-prose text-[1rem] leading-relaxed text-muted-foreground md:text-[1.08rem] md:leading-8">
            {description}
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <div
      className={cn(
        "mb-14 flex flex-col gap-7 md:mb-[4.75rem] md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="max-w-2xl space-y-5">
        <p
          className={cn(
            "text-[0.6875rem] font-semibold uppercase tracking-[0.26em]",
            eyebrowCls
          )}
        >
          {eyebrow}
        </p>
        <h2
          id={titleId}
          className="font-heading premium-heading text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.1] text-foreground"
        >
          {title}
        </h2>
        {description ? (
          <p className="text-[1rem] leading-relaxed text-muted-foreground md:text-[1.08rem] md:leading-8">
            {description}
          </p>
        ) : null}
      </div>
      {aside ? (
        <div className="flex shrink-0 flex-col md:items-end">{aside}</div>
      ) : null}
    </div>
  )
}

export function SectionHeaderAction({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn("shrink-0 md:justify-end", className)}>{children}</div>
  )
}
