import { AnimatedStats } from "@/components/sections/animated-stats"
import { DoctorSpotlight } from "@/components/sections/doctor-spotlight"
import { EmergencyBanner } from "@/components/sections/emergency-banner"
import { FAQSection } from "@/components/sections/faq-section"
import { GalleryPreview } from "@/components/sections/gallery-preview"
import { HeroHome } from "@/components/sections/hero-home"
import { SpecialtiesGrid } from "@/components/sections/specialties-grid"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { TimingsMaps } from "@/components/sections/timings-maps"
import { TreatmentShowcase } from "@/components/sections/treatment-showcase"
import { WhyChoose } from "@/components/sections/why-choose"

export default function HomePage() {
  return (
    <>
      <HeroHome />
      <AnimatedStats className="-mt-6 pb-4 md:-mt-8 md:pb-6 lg:-mt-10" />
      <DoctorSpotlight />
      <div className="section-divider-top">
        <EmergencyBanner />
      </div>
      <SpecialtiesGrid />
      <WhyChoose />
      <div className="section-divider-top">
        <TreatmentShowcase />
      </div>
      <GalleryPreview />
      <TestimonialsSection />
      <TimingsMaps />
      <FAQSection
        eyebrow="Care navigation"
        title="Questions families ask before the first consult"
      />
    </>
  )
}
