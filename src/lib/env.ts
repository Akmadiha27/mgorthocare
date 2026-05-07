const stripNonDigits = (value: string) => value.replace(/\D/g, "")

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "")
  if (explicit) return explicit

  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  if (vercelUrl) return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}`

  return "http://localhost:3000"
}

const defaultWaMessage =
  "Hello MG Ortho Care, I would like to book an appointment."

/** WhatsApp conversation deep link */
export function getWhatsAppHref(message: string = defaultWaMessage): string {
  const text = encodeURIComponent(message)
  return `https://wa.me/${getWhatsAppDial()}?text=${text}`
}

/** E.164 without + for wa.me */
export function getWhatsAppDial(): string {
  const raw =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    process.env.NEXT_PUBLIC_PHONE_PRIMARY ||
    "9963566269"
  return toIndiaE164Digits(raw, "9963566269")
}

function toIndiaE164Digits(input: string, fallback10: string): string {
  let n = stripNonDigits(input || fallback10)
  if (n.length === 10 && !n.startsWith("91")) n = `91${n}`
  return n
}

export function getTelHref(): string {
  const n = toIndiaE164Digits(
    process.env.NEXT_PUBLIC_PHONE_PRIMARY || "",
    "9963566269"
  )
  return `tel:+${n}`
}

export function getAppointmentTelHref(): string {
  const n = toIndiaE164Digits(
    process.env.NEXT_PUBLIC_PHONE_APPOINTMENT || "",
    "9010775377"
  )
  return `tel:+${n}`
}
