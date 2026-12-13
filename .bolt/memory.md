# Project memory

## Product intent & audience

- Luxury website + admin dashboard for Ray's Hair Extensions Studio, a hair extensions/salon business in Chennai (Nanganallur).
- Audience: premium salon customers booking appointments (booking form: name, mobile, email, service, date, time, notes); staff use `/admin` to manage appointments.
- Core pages: Home, About Us, Hair Extensions, Hair Fixing, Hair Services, Skin Care, Gallery, Products, Contact, Booking, plus protected `/admin`.
- Deliverable stance: build visual site only; no deployment yet.

## Brand personality & voice

- Premium, luxury, confident, elegant.
- Hero headline in use: "Beautiful Hair. Beautiful Confidence."
- Official contact channels (user-supplied, canonical): Instagram `rays_hairstudio_nanganallur`, WhatsApp `wa.me/919884886005`, phone `tel:+919884886005`, email `meetanuram@gmail.com`, SMS `sms:+919884886005` on mobile.

## Visual design & UX direction

- Palette: black with metallic gold accents; gold gradient buttons; elegant serif typography.
- Subtle scroll/hover animations; responsive mobile→desktop layouts.
- Floating WhatsApp button on all pages; now links to the canonical WhatsApp chat.
- Header/footer carry the studio logo; logo supplied as a PDF and rendered at runtime (header, footer, admin) — no text/icon substitutes.
- Imagery: real salon photography with consistent aspect ratios and proper overlay treatment on the full-width hero.
- Gallery: responsive grid, hover effects, lightbox/larger-view option.
- Contact links follow platform conventions: external web links (Instagram) open in new tabs via plain anchors; `tel:`/`mailto:`/`sms:` links keep native device behavior. Avoid conflicting click handlers on contact links.
- SEO: per-page titles/descriptions, semantic HTML, alt text, sitemap.xml, robots.txt (admin excluded).

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons; `@/` path alias. No extra UI/icon packages beyond a PDF-rendering dependency added solely to display the supplied logo artwork.
- Bookings persist to Bolt Database (`appointments` table); env wiring verified.
- No invented content: no prices, testimonials, certifications, business claims, or services — editable placeholders used where info is missing; placeholder copy is clearly marked.
- No admin account exists yet; dashboard is protected until staff credentials are created (user must supply chosen email/password — store nothing in memory).
- All contact/social links audited and fixed (2025 session): Instagram previously pointed to a generic homepage and email used an old address; everything now uses the canonical links above as plain anchors. Phone/SMS links target mobile-supported devices.
- PDF logo renderer initially threw a browser error; fixed via worker configuration of the existing renderer. Keep this pattern if logo rendering issues recur.
- Pexels was temporarily unavailable in one session; images were wired to an easy config so real photos drop in without layout changes.
- Past bug fixed: a page-navigation helper returned a value React treated as an effect cleanup, crashing the app. Regression checks now include type check + lint + production build + browser error log.

## Open questions & assumptions

- Logo: confirm runtime PDF rendering preserves proportions and legibility on black; a PNG may be preferable long-term.
- All service descriptions, about text, and testimonials are placeholders pending real copy from the user.
- Real professional photography may need to be sourced/replaced once the photo service is reliably available.
- Admin account creation and any auth hardening remain before deployment.
- Deployment is intentionally deferred until the user approves.
- Verify `sms:` link behavior across iOS/Android (format quirks possible).