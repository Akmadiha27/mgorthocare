"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Phone } from "lucide-react"

import { clinic } from "@/data/site"
import { mainNav } from "@/config/nav"
import { getAppointmentTelHref } from "@/lib/env"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function SiteHeader() {
  const pathname = usePathname()

  const linkCls = (href: string) =>
    cn(
      "relative rounded-xl px-3 py-2.5 pb-3 text-[0.8125rem] font-semibold tracking-tight transition-[background-color,color,transform] hover:-translate-y-px hover:bg-muted/60 hover:text-primary",
      pathname === href
        ? "nav-link-active text-primary"
        : "text-muted-foreground"
    )

  return (
    <header className="sticky top-0 z-50 border-b border-border/45 bg-[color-mix(in_oklab,var(--background),white_8%)]/92 shadow-[0_20px_70px_-50px_rgb(15_43_92_/_52%)] backdrop-blur-2xl backdrop-saturate-150 supports-[backdrop-filter]:bg-[color-mix(in_oklab,var(--background),transparent_30%)]">
      <div className="shell-x flex h-[4.35rem] items-center justify-between gap-3 md:h-[4.65rem]">
        <Link
          href="/"
          className="focus-ring-brand group flex items-center gap-2.5 text-left rounded-xl"
        >
          <span className="relative block h-11 w-11 overflow-hidden rounded-2xl shadow-[0_16px_40px_-20px_rgb(15_43_92_/_55%)] ring-2 ring-white/25 transition group-hover:-translate-y-px md:h-[3.125rem] md:w-[3.125rem]">
            <Image
              src="/logo.jpg"
              alt={`${clinic.name} logo`}
              fill
              className="object-cover"
              sizes="50px"
              priority
            />
          </span>
          <span className="leading-[1.12]">
            <span className="font-heading block text-[clamp(1rem,2.2vw,1.125rem)] font-semibold tracking-[-0.02em] text-foreground">
              {clinic.name}
            </span>
            <span className="text-[0.7rem] font-medium leading-tight tracking-wide text-muted-foreground sm:text-[0.775rem]">
              {clinic.subtitle}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {mainNav.map((item) => (
            <Link key={item.href} className={linkCls(item.href)} href={item.href}>
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            nativeButton={false}
            render={<a href={getAppointmentTelHref()} />}
            size="sm"
            className="hidden rounded-xl bg-brand-red font-semibold text-white shadow-md shadow-brand-red/20 hover:bg-brand-red/90 sm:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            Call
          </Button>
          <Button
            nativeButton={false}
            render={<Link href="/appointment" />}
            size="sm"
            className="hidden rounded-xl font-semibold shadow-sm md:inline-flex"
          >
            Book appointment
          </Button>

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="border-border/80 shadow-sm lg:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="gap-8 border-l border-border/60">
              <SheetHeader>
                <SheetTitle className="font-heading text-left text-xl font-semibold tracking-tight">
                  {clinic.fullName}
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1">
                {mainNav.map((item) => (
                  <SheetClose
                    key={item.href}
                    nativeButton={false}
                    render={
                      <Link
                        className={cn(
                          "rounded-2xl px-4 py-3.5 text-base font-semibold tracking-tight transition hover:bg-muted/80",
                          pathname === item.href && "bg-primary/[0.08] text-primary"
                        )}
                        href={item.href}
                      />
                    }
                  >
                    {item.title}
                  </SheetClose>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-2.5 border-t border-border pt-6">
                <Button
                  nativeButton={false}
                  render={<a href={getAppointmentTelHref()} />}
                  className="h-11 w-full bg-brand-red font-semibold text-white hover:bg-brand-red/90"
                >
                  <Phone className="size-4" aria-hidden />
                  Call clinic
                </Button>
                <Button
                  nativeButton={false}
                  render={<Link href="/appointment" />}
                  className="h-11 w-full font-semibold shadow-sm"
                >
                  Book appointment
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
