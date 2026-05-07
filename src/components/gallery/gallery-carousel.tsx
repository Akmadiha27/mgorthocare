"use client"

import Image from "next/image"
import { useState } from "react"

import type { GalleryItem } from "@/data/site"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Phase = "before" | "after"

export function GalleryCarousel({ items }: { items: GalleryItem[] }) {
  const [phase, setPhase] = useState<Phase>("before")

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Slider with before / after views—educational samples only.
        </p>
        <div className="flex gap-2">
          <Button
            variant={phase === "before" ? "default" : "outline"}
            size="sm"
            onClick={() => setPhase("before")}
            aria-pressed={phase === "before"}
          >
            Before
          </Button>
          <Button
            variant={phase === "after" ? "default" : "outline"}
            size="sm"
            onClick={() => setPhase("after")}
            aria-pressed={phase === "after"}
          >
            After
          </Button>
        </div>
      </div>

      <Carousel className="w-full px-10">
        <CarouselContent>
          {items.map((item) => (
            <CarouselItem key={item.id}>
              <div className="glass-panel overflow-hidden rounded-[2rem] p-6">
                <p className="font-heading px-2 text-xl font-semibold">
                  {item.title}
                </p>
                <p className="mt-3 px-2 text-xs text-muted-foreground">
                  {item.caption}
                </p>
                <div className="relative mt-6 aspect-video overflow-hidden rounded-2xl bg-muted shadow-inner transition">
                  <Image
                    src={phase === "before" ? item.beforeSrc : item.afterSrc}
                    alt={
                      phase === "before"
                        ? `${item.title} — pre-treatment illustrative`
                        : `${item.title} — post-milestone illustrative`
                    }
                    fill
                    sizes="(max-width:1280px) 100vw, 1100px"
                    className={cn(
                      "object-cover transition",
                      phase === "before" && "grayscale"
                    )}
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="border-border/70 bg-background/90 backdrop-blur" />
        <CarouselNext className="border-border/70 bg-background/90 backdrop-blur" />
      </Carousel>
    </div>
  )
}
