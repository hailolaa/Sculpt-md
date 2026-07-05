# SculptMD React Rebuild

React/Vite rebuild of the SculptMD website with the live site's routes, treatment content, prices, CTAs, and page structure preserved in data-driven components.

## Run Locally

```bash
npm install
npm run dev -- --host 0.0.0.0 --port 5175
```

The dev server runs at:

```text
http://localhost:5175/
```

## Build

```bash
npm run build
```

## Google Reviews

Copy `.env.example` to `.env` for local development. The home review carousel can load real Google Maps reviews through the Google Maps JavaScript Places library:

```bash
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
VITE_GOOGLE_PLACE_ID=your_sculptmd_place_id
```

If `VITE_GOOGLE_PLACE_ID` is omitted, the app looks up `SculptMD, 2-4 Great Eastern Street, London` before loading reviews.

## Environment

Browser-safe settings use the `VITE_` prefix:

```bash
VITE_GTM_ID=GTM-XXXXXXX
VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_CONTACT_PHONE_HEADER=02070461354
VITE_CONTACT_PHONE_HEADER_HREF=tel:+442070461354
VITE_CONTACT_PHONE_FOOTER="(+44)7824 044333"
VITE_CONTACT_PHONE_HREF=tel:+447824044333
VITE_CONTACT_EMAIL=bookings@sculptmd.co.uk
VITE_LEAD_RECIPIENT_EMAIL=bookings@sculptmd.co.uk
```

Brevo SMTP settings are server-only and should not be prefixed with `VITE_`, otherwise they will be exposed to the browser bundle:

```bash
BREVO_SMTP_HOST=smtp-relay.brevo.com
BREVO_SMTP_PORT=587
BREVO_SMTP_SECURE=false
BREVO_SMTP_USERNAME=your_brevo_smtp_login
BREVO_SMTP_PASSWORD=your_brevo_smtp_key
BREVO_FROM_EMAIL=bookings@sculptmd.co.uk
BREVO_FROM_NAME="SculptMD Website"
LEAD_RECIPIENT_EMAIL=bookings@sculptmd.co.uk
```

## Structure

- `src/data/siteData.js` keeps site copy, navigation, contact details, treatments, FAQs, fallback reviews, and gallery labels.
- `src/app` contains the small route resolver and app composition.
- `src/components` contains reusable layout, section, CTA, image, and result components.
- `src/pages` contains page-level composition for home, about, treatment, and legal routes.
- `src/styles/global.css` contains the visual system and responsive layout.

## Notes

The rebuild uses the live SculptMD media URLs for the main home page assets.
