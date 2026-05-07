import { clinic, doctor, locations } from "@/data/site"
import { getSiteUrl, getTelHref } from "@/lib/env"

export function localBusinessJsonLd() {
  const url = getSiteUrl()
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: clinic.fullName,
    url,
    image: `${url}/og.svg`,
    telephone: getTelHref().replace("tel:", ""),
    email: clinic.email,
    location: locations.map((loc) => ({
      "@type": "Place",
      name: loc.label,
      address: {
        "@type": "PostalAddress",
        streetAddress: loc.address,
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
    })),
    medicalSpecialty: "Orthopaedic",
    physician: {
      "@type": "Physician",
      name: doctor.name,
      medicalSpecialty: "Orthopaedic Surgery",
      jobTitle: doctor.title,
    },
  }
}
