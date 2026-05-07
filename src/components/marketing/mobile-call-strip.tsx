"use client"

import Link from "next/link"
import { Phone } from "lucide-react"

import { getTelHref } from "@/lib/env"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function MobileCallStrip({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-border/60 bg-[color-mix(in_oklab,var(--background),white_14%)]/92 px-4 py-3.5 pb-[max(0.85rem,env(safe-area-inset-bottom))] shadow-[0_-26px_60px_-40px_rgb(15_43_92_/_18%)] backdrop-blur-2xl md:hidden",
        className
      )}
    >
      <Button
        nativeButton={false}
        render={<a href={getTelHref()} />}
        className="h-11 flex-1 rounded-xl bg-brand-red text-[0.9rem] font-semibold tracking-tight text-white shadow-lg shadow-brand-red/25 hover:bg-brand-red/[0.94]"
      >
        <Phone className="size-4" aria-hidden strokeWidth={2} />
        Call now
      </Button>
      <Button
        nativeButton={false}
        render={<Link href="/appointment" />}
        className="h-11 flex-1 rounded-xl bg-primary text-[0.9rem] font-semibold tracking-tight text-primary-foreground shadow-lg shadow-primary/28 hover:bg-primary/[0.94]"
      >
        Book visit
      </Button>
    </div>
  )
}
