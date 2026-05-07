export function InnerPageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
}) {
  return (
    <header className="relative overflow-hidden border-b border-border/55 bg-gradient-to-b from-muted/[0.45] via-background/90 to-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_120%_at_28%_-35%,color-mix(in_oklab,var(--color-brand-blue),transparent_88%),transparent)]" />
      <div className="shell-x relative space-y-5 py-[clamp(3.25rem,7vw,5.25rem)]">
        {eyebrow ? (
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-brand-red/95">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-heading max-w-4xl text-[clamp(2.1rem,5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
          {title}
        </h1>
        {subtitle ? (
          <p className="max-w-3xl text-[1.065rem] leading-relaxed tracking-tight text-muted-foreground md:text-[1.1rem] md:leading-8">
            {subtitle}
          </p>
        ) : null}
      </div>
    </header>
  )
}
