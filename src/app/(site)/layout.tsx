import { SiteFooter } from "@/components/marketing/site-footer"
import { SiteHeader } from "@/components/marketing/site-header"
import { SkipLink } from "@/components/marketing/skip-link"
import { MobileCallStrip } from "@/components/marketing/mobile-call-strip"
import { WhatsAppFloat } from "@/components/marketing/whatsapp-float"

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="mesh-page-bg flex min-h-dvh flex-col bg-background">
      <SkipLink />
      <SiteHeader />
      <main id="main-content" className="flex-1 pb-[5.85rem] md:pb-10">
        {children}
      </main>
      <SiteFooter />
      <WhatsAppFloat />
      <MobileCallStrip />
    </div>
  )
}
