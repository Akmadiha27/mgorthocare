import type { Metadata, Viewport } from "next"
import { Geist_Mono, Manrope, Playfair_Display } from "next/font/google"

import { StructuredDataLd } from "@/components/marketing/structured-data"
import { clinic } from "@/data/site"
import { getSiteUrl } from "@/lib/env"

import "./globals.css"

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
})

const manrope = Manrope({
  variable: "--font-sans-body",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${clinic.fullName} | Orthopaedic Surgeon Hyderabad`,
    template: `%s · ${clinic.name}`,
  },
  description: clinic.tagline,
  keywords: [
    "orthopaedic surgeon Hyderabad",
    "fracture clinic Malakpet",
    "joint replacement Hyderabad",
    "MG Ortho Care",
    "Dr Mohd Tanzeel Munawar",
  ],
  authors: [{ name: "Dr. Mohd Tanzeel Munawar" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: clinic.fullName,
    title: clinic.fullName,
    description: clinic.tagline,
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: clinic.fullName }],
  },
  twitter: {
    card: "summary_large_image",
    title: clinic.fullName,
    description: clinic.tagline,
  },
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
}

export const viewport: Viewport = {
  themeColor: "#0f2b5c",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="light">
      <body
        className={`${manrope.variable} ${playfair.variable} ${geistMono.variable} min-h-dvh flex flex-col antialiased`}
      >
        <StructuredDataLd />
        {children}
      </body>
    </html>
  )
}
