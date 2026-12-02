# Gau Seva Goshala — cow sanctuary website

A complete, production-quality **frontend-only** website for a cow shelter (goshala) near Hyderabad. Built with Next.js App Router, React 19, strict TypeScript, modern vanilla CSS, Framer Motion and Recharts.

> **Demo notice**
> This repository is a frontend demonstration. The organisation name **Gau Seva Goshala**, phone number, address, registration numbers, photographs, stories and financial figures are placeholders. No payments are processed, no form data is transmitted and no data is stored. Replace every placeholder before launch.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # strict TypeScript
npm run lint       # ESLint
npm run build      # prebuild typecheck + production build
npm run start      # serve the production build
```

Requires Node.js 20.9 or newer. Deploy-ready for Vercel with no extra configuration.

`npm run build` automatically runs `prebuild` → `tsc --noEmit`. Next's duplicate
in-build type checker is disabled in `next.config.ts` because it spawns a piped
worker process that is blocked in some restricted Windows environments. Type
errors still fail the build through `prebuild`. The config uses Next worker
threads and one CPU so static generation also works in those environments.
Run `npm run lint` separately; Next 16 does not run ESLint as part of `next build`.

Environment variables: **none required**.

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 App Router, React 19, TypeScript strict |
| Styling | Modern vanilla CSS: `@layer`, custom properties, nesting, container queries, `:has()`, `color-mix()`, `aspect-ratio`, logical properties, `@view-transition` |
| Animation | Framer Motion — scroll reveals, counters, carousel, drawer, toasts, dialogs |
| Forms | React Hook Form + Zod, fully client-side |
| Data | Typed local files in `/data` |
| Icons | `lucide-react` + small hand-authored brand SVGs |
| Images | `next/image`, central registry, Unsplash remote patterns |
| Charts | Recharts (fund-usage pie) |
| Fonts | `next/font/google`: Playfair Display, Inter; system Devanagari fallback |

---

## Project structure

```text
app/
  layout.tsx                 Root shell, fonts, metadata, providers
  page.tsx                   Home (all sections + JSON-LD)
  about/ our-work/           Organisation pages
  cows/ [slug]/              Filterable herd + dynamic cow profiles
  adopt/ donate/             Sponsorship and donation UI
  volunteer/ products/       Forms and catalogue modal
  events/ [slug]/            Calendar-style events + details
  gallery/ blog/ [slug]/     Lightbox gallery, journal + article
  transparency/              Recharts fund chart, reports, certificates
  visit/ faq/ contact/       Practical pages
  privacy-policy/ terms/ refund-policy/
  not-found.tsx loading.tsx error.tsx
  sitemap.ts robots.ts manifest.ts
components/
  layout/                    Header, Footer, Logo
  forms/                     Field primitives, all validated forms
  cards/                     CowCard, EventCard, BlogCard
  cows/ blog/ products/ ...
  transparency/              FundUsageChart
  home/                      TestimonialSlider
  legal/ ui/                 Reusable layout and interaction primitives
data/
  images.ts cows.ts products.ts events.ts posts.ts testimonials.ts
  faqs.ts donation.ts about.ts work.ts gallery.ts volunteer.ts
  transparency.ts legal.ts
lib/                         site config, navigation, SEO helpers, Zod schemas
types/                       Every content model (Cow, Product, Event, Post, …)
styles/                      globals.css + components.css
public/                      icon, OG image, UPI/map placeholders, report PDFs
scripts/generate-assets.py   Regenerates the OG image and placeholder PDFs
```

---

## Where to edit content

| Need to change | File |
|---|---|
| Name, phone, email, address, bank, UPI, registrations | `lib/site.ts` |
| Every image URL and alt text | `data/images.ts` |
| Cow profiles, stories and care costs | `data/cows.ts` |
| Products and prices | `data/products.ts` |
| Events and festivals | `data/events.ts` |
| Blog articles | `data/posts.ts` |
| Testimonials | `data/testimonials.ts` |
| FAQs by topic | `data/faqs.ts` |
| Donation presets, seva packages, sponsorship plans | `data/donation.ts` |
| Team, trustees, timeline, partners, registrations | `data/about.ts` |
| Programmes / our work | `data/work.ts` |
| Gallery items | `data/gallery.ts` |
| Volunteer roles and safety rules | `data/volunteer.ts` |
| Reports, fund allocation, certificates | `data/transparency.ts` |
| Legal placeholder text | `data/legal.ts` |
| Header/footer navigation | `lib/navigation.ts` |
| Design tokens, layout, components | `styles/globals.css`, `styles/components.css` |

After renaming the organisation, also update the literal legal/placeholder strings in `data/faqs.ts`, `data/legal.ts`, and the brand mark character in `components/layout/Logo.tsx`.

### Swapping images

1. Edit the URL in `data/images.ts`. Remote hosts must be allow-listed in `next.config.ts` under `images.remotePatterns`.
2. Images use `fill` + `sizes`; keep meaningful `alt` text and a `blurDataURL` if available.
3. Replace the UPI and map placeholders in `/public/images` with real assets.
4. The demo uses free Unsplash photography. Confirm licensing and obtain the trust's own photographs before a real launch.

### Placeholder reports and OG image

The PDF files in `public/reports` are generated placeholder covers; replace them with real audited reports. To regenerate the generated assets:

```bash
python scripts/generate-assets.py
```

(Requires Pillow and Windows system fonts. For other systems, change the font paths at the top of the script.)

---

## What is mocked and needs a backend later

All form submission is intentionally local-only. Search for `// TODO: connect backend` (and the equivalent comments) to find integration points.

1. **Donations**
   - Connect an Indian payment gateway (Razorpay / Stripe India / PayU).
   - Verify payments server-side; never trust a client success callback.
   - Create an authenticated receipt workflow, 80G numbering and email delivery.
   - Replace the placeholder UPI QR and bank details after trust verification.
   - Add webhook handling, idempotency, refunds and reconciliation.

2. **Forms (contact, volunteer, adoption, visit, newsletter)**
   - Send submissions to a backend or form service.
   - Add spam protection, rate limiting and server-side Zod validation.
   - Add an admin inbox / CRM integration and confirmation emails.
   - Newsletter needs double opt-in, consent records and unsubscribe handling.

3. **Adoption / sponsorship management**
   - Persist donor–cow relationships.
   - Generate monthly updates and receipts.
   - Handle plan changes, pauses, lapses and waiting lists.

4. **Product enquiries**
   - WhatsApp links currently open a pre-filled message; no order exists.
   - A future shop needs inventory, GST, shipping, returns and payment integration.
   - Product certificates and batch records must be published before sale.

5. **Blog CMS**
   - Content is typed local data today. Move to a CMS/MDX pipeline with draft previews, authors, scheduling and image CDN.
   - Keep `data/posts.ts` as the canonical shape if migrating.

6. **Reports and registrations**
   - Upload real audited reports, 80G/12A/CSR certificates and a verified registration page.
   - Consider hosting reports in object storage with stable URLs.

7. **Maps**
   - Replace the static map placeholder with a verified embedded map or a link to accurate directions.

8. **Analytics and monitoring**
   - Add privacy-respecting analytics with consent, error monitoring and Core Web Vitals reporting.
   - The current site has no tracking scripts.

---

## Accessibility & performance notes

- Semantic landmarks, a skip link, visible focus rings, labelled form fields, `aria-live` status messages, accessible native `<dialog>` modals and keyboard-operable gallery/lightbox.
- `prefers-reduced-motion` is respected across CSS and React animations.
- All photographs are remote/optimised with `next/image`, `sizes` and blur placeholders where available.
- Colour pairs follow the WCAG AA target, with dark text on saffron CTAs rather than white.
- Fonts are loaded through `next/font` with `display: swap`; Devanagari uses the platform's system font fallback to avoid an extra webfont on the critical path.
- Try Lighthouse on a production build: `npm run build && npm run start`.
- Framer Motion is intentionally deferred: the testimonial carousel is dynamically
  imported when it approaches the viewport, keeping the animation library out of
  the initial bundle. Content is still server-rendered as a static first testimonial.
- Reveal animations use CSS scroll-driven animation with a fully visible fallback
  in browsers that do not support `animation-timeline`.

### Known limits of the demo

- Remote Unsplash images can change or become unavailable; replace with owned assets.
  The image CDN cache should be warmed or images localised before a traffic spike.
- The Google fonts fetch happens at build time.
- Legal copy, figures, FAQ answers and stories are illustrative and need verification by the trust.
- Lighthouse mobile audit on an earlier build scored **Accessibility 100, SEO 100,
  Best Practices 96, Performance 79**. Performance is the one target not yet met
  locally; the final build defers the Framer bundle and reduces font files. Re-run
  Lighthouse in a normal desktop Chrome environment after deploying to verify the
  final numbers. The rich, long-form home page and remote images are the main costs.

---

## Verification

```bash
npm run typecheck   # 0 errors
npm run lint        # 0 errors / 0 warnings
npm run build       # prebuild typecheck + production build, 0 errors
```

The project uses strict TypeScript (`strict`, `noImplicitAny`, `noUncheckedIndexedAccess`) and no `any`.

---

Made with care for the ordinary mornings.