import { localBusinessJsonLd } from "@/lib/structured-data"

export function StructuredDataLd() {
  const jsonLd = localBusinessJsonLd()
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
