# Bluecross Laboratory | Nadiad — Website

Fast, mobile-first, zero-build single-page website for **Bluecross Laboratory**, Nadiad, Gujarat.

## Files

- `index.html` — Semantic page structure, SEO metadata, and mobile sticky booking bar.
- `styles.css` — Responsive medical-trust design system (`#0B4F8A`, `#0E9AA7`, `#FFFFFF`, `#F4F7FA`, `#1E293B`).
- `config.js` — **Single file to edit** with your Google Business Profile (GBP) details, phone/WhatsApp number, opening hours, Google Maps embed URL, packages, and patient reviews.
- `app.js` — Populates packages, WhatsApp booking links, Google Map iframe, inquiry form submission, and mobile menu.
- `favicon.svg` — Medical cross brand icon.
- `vercel.json` — Vercel static hosting configuration & security headers.

## Before Going Live: Update `config.js`

Open `config.js` and replace these placeholders with your exact Google Business Profile details:

1. `address` — Exact clinic address in Nadiad.
2. `phoneDisplay` — Display phone number (e.g. `+91 98765 43210`).
3. `phoneNumber` — Callable phone number (e.g. `+919876543210`).
4. `whatsappNumber` — Country code + digits only, no `+` or spaces (e.g. `919876543210`).
5. `openingHours` — Your real clinic timings.
6. `googleRating` — e.g. `4.8★ (120+ Google Reviews)`.
7. `googleReviewUrl` — Direct link to your GBP review page.
8. `googleMapsEmbedUrl` — Copy the `src="..."` URL from Google Maps → **Share → Embed a map**.
9. `reviews` — Replace the 3 sample review quotes with verified Google reviews.

## Local Preview

```bash
cd /Users/manali/bluecross-laboratory
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy to Vercel

### Option 1: Vercel CLI (Fastest via terminal)
```bash
npm install -g vercel
cd /Users/manali/bluecross-laboratory
vercel --prod
```

### Option 2: GitHub → Vercel (Auto-deploys on every update)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework Preset: **Other** (no build command needed). Click **Deploy**.
