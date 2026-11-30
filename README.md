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
- Real editorial photography rendered through `next/image`, compressed at source and delivered as AVIF or WebP
- Security response headers, origin checks, payload limits, and bounded rate limiting on the contact API
- `prefers-reduced-motion` support throughout
- React Hook Form and Zod contact form with honeypot and basic rate limiting
- Resend email delivery through `/api/contact`
- Per-page metadata, generated Open Graph image, image sitemap, `robots.txt`, and JSON-LD
- Answer engine optimization: visible FAQ page, `FAQPage` and `HowTo` schema, and a generated `/llms.txt`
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
- `verification`: Google, Bing, and Yandex verification codes for search consoles
- `faqs`, `collaborationSteps`: visible AEO content and structured data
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
- Input rules: choice fields must match the configured options, and line breaks are rejected in single-line fields
- Honeypot: hidden `companyWebsite` field returns success for bots so they stop retrying
- Origin check: browser requests must come from the site's own host
- Content type: only JSON requests are accepted
- Payload limit: request bodies over 16 KB are rejected before parsing
- Rate limit: 5 requests per 10 minutes per real IP, with `Retry-After` on 429 responses

The rate limit store is bounded and cleans expired entries so it cannot grow forever. It is still in memory, so each serverless instance has its own counter. For stronger protection add Upstash Redis or Vercel WAF rate limiting.

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import the repository in Vercel.
3. Set the three environment variables above.
4. Update `site.siteUrl` and `site.instagramUrl` in `src/config/site.ts` to your real URLs.
5. Replace the placeholder images, PDF, stats, and affiliate links.
6. Deploy. Vercel detects Next.js automatically.

After deploying, confirm:

- `/sitemap.xml` and `/robots.txt` show the production domain
- `/faq` and `/llms.txt` are public
- the Open Graph preview looks right in a social sharing debugger
- a test inquiry arrives in `CONTACT_TO_EMAIL`

## Search engine and answer engine setup

The technical SEO layer is already in place:

- one canonical URL per page, plus Open Graph and X card metadata
- `Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `FAQPage`, `HowTo`, `ItemList`, `Product`, and `CreativeWork` structured data
- an XML sitemap with images for posts, case studies, and products
- crawler rules for Google, Bing, Yandex, DuckDuckGo, Apple, and major AI answer engines
- a plain text `/llms.txt` brief that summarizes the account, key pages, process, and FAQ
- a visible `/faq` page linked from the footer so the structured data matches real content

To finish verify ownership:

1. Add this site in Google Search Console and choose the HTML tag method.
2. Copy only the verification code, not the whole meta tag, into `verification.google` in `src/config/site.ts`.
3. Repeat for Bing Webmaster Tools and Yandex if you use them, using `verification.bing` and `verification.yandex`.
4. Commit, push, and let Vercel redeploy.
5. In Search Console, submit `https://tiny-mujtaba.vercel.app/sitemap.xml` and request indexing for the homepage, media kit, collaborations, FAQ, and favorites.

Structured data can be checked with Google's Rich Results Test. FAQ and HowTo rich results are not guaranteed, but the markup still helps machines understand the site. Keep all FAQ answers visible on the page, and keep prices, stats, and brand names truthful before promotion.

## Security headers

`next.config.ts` sets a content security policy plus `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy`. Vercel adds HSTS. The `X-Powered-By` header is disabled.

If you add third-party scripts, fonts, analytics, or image hosts, update the content security policy in `next.config.ts` at the same time.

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
