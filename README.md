# MG Ortho Care — Marketing Website

Production-oriented marketing site for **MG Ortho Care Fracture & Joint Clinic** (Hyderabad), built with the App Router, premium healthcare UI patterns, and content driven from a single data module.

## Stack

- **Next.js 16** (App Router, React 19)
- **TypeScript**
- **Tailwind CSS v4** + **Shadcn UI** (base-nova)
- **Framer Motion** (section reveals + numeric counters)

## Architecture

| Area | Purpose |
| --- | --- |
| `src/app/(site)` | Public pages sharing `SiteHeader`, `SiteFooter`, WhatsApp FAB, mobile call strip |
| `src/app/layout.tsx` | Fonts (DM Sans + Playfair Display), global SEO defaults, JSON-LD |
| `src/data/site.ts` | **Single source of truth** — copy, specialties, timings, testimonials, gallery |
| `src/lib/env.ts` | Phone/WhatsApp/`metadataBase` helpers from `NEXT_PUBLIC_*` variables |
| `src/app/api/appointment/route.ts` | Mock POST endpoint (logs payload; swap for CRM/EHR webhook) |

The UI avoids scattering clinic strings across components—update **`src/data/site.ts`** plus **`.env`** for launches.

## Environment variables

Copy `.env.example` to `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://www.mgorthocare.com
NEXT_PUBLIC_PHONE_PRIMARY=919963566269
NEXT_PUBLIC_PHONE_APPOINTMENT=919010775377
NEXT_PUBLIC_WHATSAPP_NUMBER=919963566269
```

Digits-only or `+91` variants are normalized in `src/lib/env.ts`.

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Accessibility & UX notes

- Skip link targets `#main-content`
- Semantic landmarks (`header`, `main`, `footer`, labelled carousels)
- Sticky navigation, smooth scrolling, elevated contrast brand palette
- Mobile bottom bar (`Call now` / `Book visit`) preserves thumb reachability
- Floating WhatsApp CTA prefilled with a booking-oriented message

## SEO

- Shared `metadata` + `viewport` theme colour in `src/app/layout.tsx`
- Route-level `metadata` exports on inner pages
- `src/app/sitemap.ts` & `src/app/robots.ts`
- Structured data (`MedicalClinic`) via `src/lib/structured-data.ts`
- `public/og.svg` referenced for Open Graph / Twitter previews (replace with raster PNG later if crawlers struggle with SVG).

## Imagery & gallery

Gallery items use permissive stock photography URLs whitelisted in `next.config.ts`. Swap to on-brand radiographs or authorised patient media before production launches; ensure HIPAA / local regulations compliance.

Brand screenshots stored under your workspace `assets/` folder can be copied into `web/public/branding/` and referenced via Next `<Image>` when ready.

## Deployment

### Vercel (recommended)

1. Import this repository in Vercel (project root is this folder).
2. Configure the environment variables listed above under **Project → Settings → Environment Variables**.
3. Set **Production Environment Variables** at minimum:
   - `NEXT_PUBLIC_SITE_URL=https://www.mgorthocare.com`
   - `NEXT_PUBLIC_PHONE_PRIMARY=919963566269`
   - `NEXT_PUBLIC_PHONE_APPOINTMENT=919010775377`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=919963566269`
4. Connect the production domain (`www.mgorthocare.com`) and ensure DNS is verified.
5. `npm run build` must succeed locally before deploy.

### Production readiness checklist

- Use real backend integration for `POST /api/appointment` (CRM/EHR/webhook).
- Add bot/rate-limit protection for appointment intake (e.g., Turnstile + Upstash/edge limiter).
- Replace any stock gallery assets with licensed clinic media.
- Verify `robots.txt`, `sitemap.xml`, and metadata previews on the live domain.
- Enable Vercel Analytics/Speed Insights after launch and monitor Web Vitals.

### Static export

This project uses **dynamic API routes** and **SSR metadata**. Full static export (`output: 'export'`) requires removing or externalising `/api/appointment`. For brochure-only hosting, replace the POST handler with a third-party form service.

## Replacing mock booking backend

Hook `AppointmentForm` to your stack:

1. Modify `fetch("/api/appointment", …)` to your REST/gRPC/webhook endpoint.
2. Remove or rewrite `src/app/api/appointment/route.ts`.
3. Add server-side validation (zod/Yup), rate limiting (Upstash/IP), PHI handling, audit logs, TLS only.

## Licensing

Hospital-specific content belongs to MG Ortho Care. Code generated for this scaffold is provided as-is for the clinic’s deployments.
