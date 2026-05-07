import { NextResponse } from "next/server"

import { clinic } from "@/data/site"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type AppointmentPayload = {
  name: string
  phone: string
  concern?: string
  preferredDate?: string
}

function isValidPayload(input: unknown): input is AppointmentPayload {
  if (!input || typeof input !== "object") return false

  const body = input as Record<string, unknown>
  const name = typeof body.name === "string" ? body.name.trim() : ""
  const phone = typeof body.phone === "string" ? body.phone.replace(/\D/g, "") : ""
  const concern = typeof body.concern === "string" ? body.concern : ""
  const preferredDate = typeof body.preferredDate === "string" ? body.preferredDate : ""

  if (name.length < 2 || name.length > 80) return false
  if (phone.length < 10 || phone.length > 13) return false
  if (concern.length > 1000) return false
  if (preferredDate.length > 40) return false

  return true
}

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 })
  }

  if (!isValidPayload(body)) {
    return NextResponse.json(
      { ok: false, error: "Invalid appointment payload" },
      { status: 422 }
    )
  }

  // Mock persistence — replace with CRM / Twilio / hospital MIS webhook.
  // Log only minimal non-PHI diagnostic fields in production.
  console.info(`[${clinic.name}] appointment intake`, {
    hasConcern: Boolean(body.concern),
    preferredDate: body.preferredDate || null,
    receivedAt: new Date().toISOString(),
  })

  return NextResponse.json(
    {
      ok: true,
      receivedAt: new Date().toISOString(),
      reference: `MOC-${crypto.randomUUID().slice(0, 8)}`,
    },
    { status: 201 }
  )
}
