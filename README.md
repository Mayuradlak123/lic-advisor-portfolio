# LIC Senior Advisor Portfolio (40 Years of Service)

A multi-page portfolio website crafted for a senior **Life Insurance Corporation of India (LIC)** advisor celebrating **40 years of dedicated service (1986–2026)** — showcasing advisory philosophy, curated LIC policies, interactive calculators, client feedback, national recognition, awards, and consultation booking.

Built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS v4**.

---

## Pages Included (8 Routes)

| Route | Purpose |
| --- | --- |
| `/` | Executive heritage homepage — split portrait hero, 40-year trust metrics, legacy story, policy categories, awards spotlight, client voices, gallery preview, and CTA |
| `/about` | Full 40-year journey, personal letter, decade-by-decade timeline (1986–2026), core advisory pillars, and credentials |
| `/policies` | Searchable & filterable directory of 10 LIC plan profiles with a Life-Goal Finder and interactive Policy Detail modal linking to pre-filled enquiries |
| `/calculator` | Interactive **Savings & Maturity Corpus Estimator** (with SVG donut chart) and **Family Protection Gap (HLV) Estimator** using Indian numbering (`₹`, `L`, `Cr`) |
| `/achievements` | Prestigious club honours (Chairman's Club, MDRT, Galaxy Club, Zonal Club) and a filterable year-by-year awards ledger |
| `/gallery` | Category-filtered photo archive with an accessible keyboard-navigable Lightbox (`Esc`, `←`, `→`) |
| `/testimonials` | Featured three-generation family story, filterable client feedback, and interactive feedback submission form |
| `/contact` | Consultation request form (supports `?plan=` query pre-fill), WhatsApp quick connect, office details, and expandable Document Checklists accordion |

---

## Easy Personalization (Single File!)

All advisor details — **name, phone number, WhatsApp number, email, LIC agency & branch codes, division, office address, statistics, awards, testimonials, policies, and checklists** — are centralized in one file:

```
src/data/advisor.ts
```

To replace the placeholder photographs with your own real portraits, office photos, or award ceremony images, swap the files inside `public/images/` using the same filenames:

- `advisor-portrait.jpg`
- `heritage-office.jpg`
- `awards-showcase.jpg`
- `ceremony-stage.jpg`
- `family-meeting.jpg`
- `legacy-family-home.jpg`
- `seminar-event.jpg`
- `heritage-desk-detail.jpg`

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (Heritage Navy `#091D36`, Warm Ivory `#FAF8F4`, Antique Gold `#C49A3A`)
- **Typography:** Playfair Display + Plus Jakarta Sans (`next/font/google`)
- **Icons:** Lucide React

---

## Note on Forms & Statutory Compliance

- The **Contact** and **Feedback** forms currently provide instant client-side validation and confirmation previews. To receive submissions by email or store them permanently, connect them to Formspree, Web3Forms, EmailJS, or a backend/Firestore endpoint.
- Includes a compliant statutory disclaimer stating that this is a personal advisor portfolio and not the official LIC of India website.
