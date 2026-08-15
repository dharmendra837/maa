# M/S Maa Kamakhya Trader's — Corporate Website

Premium static marketing site for a government empanelled civil contractor.
Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · lucide-react**.
No backend, no database — fully static and ready for **Vercel Free**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com → New Project → import the repo.
3. Framework preset auto-detects **Next.js**. Click **Deploy**. No env vars needed.

## Editing content

All content lives in plain TypeScript objects in `/data`:

- `constants.ts` — company details, nav, stats, why-us, process
- `services.ts` — service cards
- `projects.ts` — ongoing project cards (location, scope, progress, gallery)
- `gallery.ts` — gallery images + categories
- `testimonials.ts` — testimonials

## Replacing images

Drop new files into `/public/images/{hero,projects,gallery}` and update the paths
in the matching data file. Images are served through `next/image` (auto AVIF/WebP,
lazy loading, responsive sizes).

## Contact form

The form posts to **FormSubmit** (`formsubmit.co/<email>`), which needs no backend.
On the first real submission FormSubmit emails a one-time activation link to
`msmaakamakhayatraders@gmail.com` — click it once to start receiving enquiries.

## SEO

Metadata, Open Graph/Twitter cards, JSON-LD LocalBusiness schema, `robots.ts`
and `sitemap.ts` are all included. Update `COMPANY.siteUrl` in `data/constants.ts`
to your real domain before going live.
