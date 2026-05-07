import type { Metadata } from "next"

import { AppointmentForm } from "@/components/forms/appointment-form"
import { InnerPageHeader } from "@/components/marketing/inner-page-header"
import { EmergencyBanner } from "@/components/sections/emergency-banner"
import { FAQSection } from "@/components/sections/faq-section"
import { phones } from "@/data/site"

export const metadata: Metadata = {
  title: "Book an appointment",
  description: `Reserve a slot at MG Ortho Care. Call ${phones.primaryDisplay} or submit the secure intake form.`,
}

export default function AppointmentPage() {
  return (
    <>
      <InnerPageHeader
        eyebrow="Scheduling"
        title="Appointment booking desk"
        subtitle={`Prefer WhatsApp speed? Ping us anytime. Phones: ${phones.primaryDisplay} • ${phones.appointmentDisplay}`}
      />
      <EmergencyBanner />
      <AppointmentForm />
      <FAQSection
        eyebrow="Quick answers"
        title="Appointment FAQs"
      />
    </>
  )
}
