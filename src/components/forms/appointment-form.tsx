"use client"

import { FormEvent, useState } from "react"

import { locations } from "@/data/site"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type FormState =
  | { status: "idle" | "loading" | "done" | "fail"; msg?: string }

export function AppointmentForm() {
  const [state, setState] = useState<FormState>({ status: "idle" })

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formEl = e.currentTarget
    const form = new FormData(formEl)

    const payload = Object.fromEntries(form.entries())
    setState({ status: "loading" })

    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error("Request failed")

      formEl.reset()
      setState({
        status: "done",
        msg: "Request received. Expect a coordinator callback shortly.",
      })
    } catch {
      setState({
        status: "fail",
        msg: "Network error — please WhatsApp / call directly.",
      })
    }
  }

  const busy = state.status === "loading"

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel mx-auto mt-12 max-w-2xl space-y-6 rounded-3xl border border-border/70 p-8 shadow-xl"
      noValidate={false}
    >
      <div className="space-y-2">
        <h2 className="font-heading text-2xl font-bold">Appointment form</h2>
        <p className="text-sm text-muted-foreground">
          Our mock API logs requests for production you can swap in SMS, CRM,
          or hospital MIS webhooks via environment variables.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2 md:col-span-1">
          <Label htmlFor="name">
            Patient name<span className="text-brand-red">*</span>
          </Label>
          <Input required id="name" name="name" autoComplete="name" />
        </div>
        <div className="space-y-2 sm:col-span-2 md:col-span-1">
          <Label htmlFor="phone">
            Mobile<span className="text-brand-red">*</span>
          </Label>
          <Input
            required
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="email">Email (optional)</Label>
          <Input id="email" name="email" type="email" autoComplete="email" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="preferredClinic">
            Preferred clinic<span className="text-brand-red">*</span>
          </Label>
          <select
            required
            id="preferredClinic"
            name="preferredClinic"
            className="border-input placeholder:text-muted-foreground focus-visible:ring-ring/50 aria-invalid:border-destructive flex h-9 w-full rounded-lg border bg-transparent px-3 py-1 text-base shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05)] transition-[border-color,border-width,background-color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:border-2 aria-invalid:ring-[3px] aria-invalid:focus-visible:border-destructive aria-invalid:focus-visible:border-2 aria-invalid:focus-visible:ring-destructive/20 md:text-sm"
            defaultValue=""
          >
            <option value="" disabled>
              Choose location
            </option>
            {locations.map((l) => (
              <option key={l.id} value={l.label}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2 sm:col-span-2 md:col-span-1">
          <Label htmlFor="date">Ideal date</Label>
          <Input id="date" name="preferredDate" type="date" />
        </div>
        <div className="space-y-2 sm:col-span-2 md:col-span-1">
          <Label htmlFor="concern">
            Brief concern<span className="text-brand-red">*</span>
          </Label>
          <select
            required
            id="concern"
            name="chiefConcern"
            className="border-input placeholder:text-muted-foreground focus-visible:ring-ring/50 aria-invalid:border-destructive flex h-9 w-full rounded-lg border bg-transparent px-3 py-1 text-base shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05)] transition-[border-color,border-width,background-color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 md:text-sm"
            defaultValue=""
          >
            <option value="" disabled>
              Select specialty
            </option>
            <option value="fracture">Fracture / trauma</option>
            <option value="joint replacement">Joint replacement</option>
            <option value="arthroscopy">Arthroscopy</option>
            <option value="spine">Spine consultation</option>
            <option value="second opinion">Second opinion</option>
          </select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="notes">Clinical notes</Label>
          <Textarea
            id="notes"
            name="notes"
            rows={4}
            placeholder="Pain duration, swelling, scans done, surgeries in the past…"
          />
        </div>
      </div>

      {state.status === "fail" ? (
        <p className="text-sm font-medium text-destructive">{state.msg}</p>
      ) : null}
      {state.status === "done" ? (
        <p className="rounded-2xl border border-brand-yellow/70 bg-brand-yellow/20 px-4 py-3 text-sm font-semibold text-brand-ink">
          {state.msg}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={busy}
        className="h-11 w-full rounded-xl bg-brand-red text-white hover:bg-brand-red/90 sm:w-auto"
      >
        {busy ? "Submitting…" : "Submit securely"}
      </Button>
      <p className="text-xs text-muted-foreground">
        HIPAA-style hygiene is mocked here—encryption at rest + audit logs belong
        in your deployment environment.
      </p>
    </form>
  )
}
