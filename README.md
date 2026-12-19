# Dr B Karthikeya Raman Reddy — website

Website for Dr B Karthikeya Raman Reddy, Consultant Gastroenterologist & Hepatologist and Advanced
Therapeutic Endoscopist, Hyderabad (CARE Hospitals, HITEC City · Shreshta Sunrise Hospital, Shamshabad).

Same stack as the other practice sites: **Next.js 16.4.6 (App Router, Turbopack) · React 19.3 · TypeScript ·
Tailwind CSS 4 · lucide-react**. Every page except the appointment API is prerendered as static HTML.

## Run

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the build
npm run check      # typecheck + lint + build
```

Copy `.env.example` to `.env.local`. Without `RESEND_API_KEY`, the appointment form opens the visitor's email
app with the request pre-filled; with it, requests are emailed through Resend.

## Folder structure

```
src/
├── app/
│   ├── layout.tsx              root HTML, fonts, site-wide metadata
│   ├── globals.css             design tokens (colours, type scale, radii) + base styles
│   ├── (site)/                 every public page shares the header/footer layout
│   │   ├── layout.tsx
│   │   ├── page.tsx            home
│   │   ├── about/
│   │   ├── conditions/         index + [slug] (9 conditions)
│   │   ├── procedures/         index + [slug] (10 procedures)
│   │   ├── patient-education/  index + [slug] (4 guides)
│   │   ├── media/              YouTube Shorts, videos and the intro clip
│   │   ├── contact/            phone cards, directions, booking form, FAQs
│   │   ├── privacy-policy/  medical-disclaimer/
│   ├── api/appointment/        POST: validates and emails a request (Resend)
│   ├── sitemap.ts  robots.ts  manifest.ts  icon.svg  not-found.tsx
├── components/
│   ├── layout/                 Header, Footer, MobileActionBar
│   ├── sections/home/          homepage-only sections
│   ├── sections/contact/       ContactIntro, Directions, BookingBand
│   ├── sections/education/     GuideCard
│   ├── sections/shared/        PageHero, CtaBand, FaqSection, WarningSigns, LegalPage, LocationsExplorer, article/
│   ├── cards/                  ConditionCard
│   ├── forms/                  AppointmentForm
│   ├── media/                  VideoGrid
│   └── ui/                     Button, Logo, TractLine, SectionHeading, Breadcrumbs, Accordion, ParallaxBand
├── config/                     site.ts (name, contacts, credentials) · navigation.ts
├── data/                       all page copy: doctor, home, locations, contact, conditions, procedures,
│                               symptoms, media (guides), videos, reviews, faqs, credits
├── lib/                        metadata, JSON-LD schema, validation, utils
└── types/                      shared content types
public/
├── images/                     WebP/PNG: doctor, conditions, condition-cards, procedures, guides, videos, …
└── videos/                     doctor introduction clip
```

**To change content, edit `src/data/*` or `src/config/site.ts`. Pages never hard-code practice facts.**
Adding a condition or procedure to its data file creates the page, menu item, sitemap entry and schema.

## Design

- Palette: blue and white. Royal blue `#152785` (brand), dark navy `#080f40`, light-blue accent `#869bff`,
  accent-deep `#2b45c4`. Red is kept only for urgent-care warnings. The home symptom guide and patient-guides
  band keep the earlier navy/teal accents (scoped variables).
- Type: Playfair Display (headings) + Plus Jakarta Sans (body), as on the Surya Teja site. Scale classes: `type-display`, `type-h2`, `type-h3`, `type-lead`.
- Signature: `TractLine`, the digestive tract drawn as one line, used as a decorative accent.
- Layout patterns follow manikneuroclinic.com: sticky header with appointment button, split
  hero with credentials, intro with feature tiles, conditions grid, videos, timings table beside the form, dark footer.

## Sources

CARE Hospitals provider profile, the doctor's onboarding form (30 Nov 2026) and the previous site
(dr-karthik-gastrocare-hyderabad-zt7.vercel.app). See `docs/LAUNCH-CHECKLIST.md` for details to confirm.
