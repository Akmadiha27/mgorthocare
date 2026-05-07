"use client"

import { MessageCircle } from "lucide-react"

import { getWhatsAppHref } from "@/lib/env"
import { cn } from "@/lib/utils"

export function WhatsAppFloat({ className }: { className?: string }) {
  const href = getWhatsAppHref()

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(
        "focus-ring-brand fixed bottom-24 right-4 z-40 flex h-[3.6rem] w-[3.6rem] items-center justify-center rounded-full bg-[#128C7E] text-white shadow-[0_22px_54px_-18px_rgb(18_140_126_/_45%)] ring-[3px] ring-brand-yellow/[0.32] ring-offset-2 ring-offset-background transition duration-300 hover:-translate-y-1 hover:bg-[#0f7268] hover:shadow-[0_28px_64px_-20px_rgb(18_140_126_/_55%)] hover:ring-brand-yellow/45 md:bottom-10 md:right-10 md:h-[3.75rem] md:w-[3.75rem]",
        className
      )}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="size-7" aria-hidden />
    </a>
  )
}
