# Tiny Mujtaba baby influencer website

A polished, pastel, mobile-first Next.js website for a parent-managed baby influencer account. Brands can discover the account, browse a media kit, see past collaborations, shop favorites, and send a collaboration inquiry.

> **Child safety first:** the site uses a nickname only. Never add the child's full name, birth date, home address, school, or precise location to the content file or to photos.

## What's inside

- Next.js 16 App Router, TypeScript, Tailwind CSS 4, shadcn/ui
- Watermelon UI components installed with the official CLI:
  - `continuous-tabs-base` for animated Favorites category filters
  - `carousel-navigator` for testimonials carousel navigation
  - `floating-input` for contact form inputs
- Motion-based reveals, count-up stats, hover tilt, marquee, and timeline
- Real editorial photography rendered through `next/image`
- `prefers-reduced-motion` support throughout
- React Hook Form and Zod contact form with honeypot and basic rate limiting
- Resend email delivery through `/api/contact`
- Per-page metadata, generated Open Graph image, `sitemap.xml`, `robots.txt`, and JSON-LD
- All parent-editable content in `src/config/site.ts`

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Add these to `.env.local` for local development, and to your Vercel project for production:

| Variable | What it is |
| --- | --- |
| `RESEND_API_KEY` | API key from [Resend](https://resend.com/api-keys) |
| `CONTACT_TO_EMAIL` | Inbox that receives collaboration inquiries |
| `CONTACT_FROM_EMAIL` | Verified Resend sender, for example `Tiny Mujtaba <hello@yourdomain.com>` |

Without these values the site still builds and runs, but `/api/contact` returns a friendly "not configured" response. Resend requires the sender domain to be verified before it will deliver mail.

## Editing the site

Everything a parent needs to change lives in **`src/config/site.ts`**:

- `site`: nickname, handle, Instagram URL, business email, production URL, copyright year, disclosure note
- `highlights`: homepage and media-kit stats
- `featuredPosts`: Instagram post cards
- `milestones`: homepage timeline
- `audienceStats`, `contentCategories`, `collaborationTypes`: media kit
- `brandLogos`, `caseStudies`, `testimonials`: collaborations
- `products`, `productCategories`: favorites
- `privacySections`, `disclosureSections`, `legalReviewedOn`: legal pages

No component edits are needed for text or numbers. Decorative icons are chosen by the `icon` field on milestones, content categories, collaboration types, and testimonials. Available names are listed in `src/components/icon.tsx`.

### Replacing images

The starter editorial photos live in:

```text
public/images/posts/
public/images/case-studies/
public/images/products/
public/media-kit.pdf
```

The included photos are free stock images from Pexels. Replace them with your own files using the same filenames, or update the paths in `src/config/site.ts`. When using real photos:

- keep `alt` text descriptive but generic
- avoid full names, birth dates, addresses, schools, and precise locations
- avoid school uniforms, identifiable location signs, and mail with addresses
- check that background details in photos do not reveal personal information

All images render through `next/image`, which resizes and optimizes them automatically.

### Regenerating the starter PDF

```bash
node scripts/generate-placeholders.mjs
```

This recreates `public/media-kit.pdf` with the current site name. Replace it with a real media kit PDF before going live.

## Contact form details

- Client validation: React Hook Form and Zod (`src/lib/contact.ts`)
- Server validation: the same Zod schema in `src/app/api/contact/route.ts`
- Honeypot: hidden `companyWebsite` field, silently accepted for bots
- Rate limit: 5 requests per 10 minutes per IP, held in memory

The in-memory rate limit is intentionally lightweight. On serverless platforms each instance has its own counter, so for stronger protection add Upstash Redis or Vercel WAF rate limiting.

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Set the three environment variables above.
4. Update `site.siteUrl` and `site.instagramUrl` in `src/config/site.ts` to your real URLs.
5. Replace the placeholder images, PDF, stats, and affiliate links.
6. Deploy. Vercel detects Next.js automatically.

After deploying, confirm:

- `/sitemap.xml` and `/robots.txt` show the production domain
- the Open Graph preview looks right in a social sharing debugger
- a test inquiry arrives in `CONTACT_TO_EMAIL`

## Commands

```bash
npm run dev     # development server
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Project structure

```text
src/
  app/                 # routes, API handler, metadata files, OG image
  components/          # shared UI and per-page sections
  config/site.ts       # all editable content
  lib/                  # shared schema and utilities
public/images/          # replaceable editorial photos
scripts/                # starter PDF generator
```

## Notes

- The design is light-mode only on purpose: cream, baby pink, baby blue, and soft yellow.
- Animations are disabled or reduced when the visitor prefers reduced motion.
- The business email is public in the footer. Use a dedicated inbox rather than a personal address.
