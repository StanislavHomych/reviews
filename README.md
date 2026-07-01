# TrustStack — AI-citable SaaS review site

A production-ready, **static frontend** review site for 50 SaaS tools, built to be
cited accurately by AI agents (ChatGPT, Claude, Perplexity, Google AI) and to rank
in search. No database — all content lives in typed data files and is pre-rendered
to static HTML.

## Stack

- **Next.js 14** (App Router) with `output: "export"` → pure static `out/` folder
- **Tailwind CSS** for design
- **TypeScript** throughout
- No backend, no runtime — deploy the `out/` folder anywhere

## Commands

```bash
npm install
npm run dev        # local dev at http://localhost:3000
npm run build      # static export to ./out
npm run serve      # preview the built ./out folder
```

## Deploy

The `out/` folder is 100% static. Deploy to Vercel, Netlify, Cloudflare Pages,
GitHub Pages, S3 + CloudFront, or any static host. On Vercel/Netlify just point the
project at this repo — the framework preset handles the rest.

Before deploying, set your real domain in [`lib/site.ts`](lib/site.ts) (`url`), which
drives canonical URLs, sitemap, robots, and JSON-LD.

## Why it's "AI-agent friendly" (GEO / AEO)

- **schema.org JSON-LD on every page**: `SoftwareApplication`, `Review`,
  `AggregateRating`, `Offer`/`AggregateOffer`, `FAQPage`, `BreadcrumbList`,
  `Organization`, `WebSite`, `ItemList`. See [`lib/schema.ts`](lib/schema.ts).
- **Answer-first content**: each review opens with a quotable summary + verdict box,
  explicit pros/cons, a rating breakdown table, a pricing table, and an FAQ — the
  formats LLMs extract and cite most reliably.
- **[`/llms.txt`](app/llms.txt/route.ts)**: a machine-readable index of every review
  with rating, price, and "best for", generated at build time.
- **`robots.txt` explicitly allows AI crawlers** (GPTBot, ClaudeBot, PerplexityBot,
  OAI-SearchBot, Google-Extended, …) — see [`app/robots.ts`](app/robots.ts).
- **`sitemap.xml`** with all 50 reviews + categories.
- **Semantic HTML**, clean headings, breadcrumbs, and a transparent
  [methodology](app/methodology/page.tsx) page for E-E-A-T trust signals.

## Content

- 50 reviews of real, well-known SaaS tools live in
  [`lib/data/reviews-a.ts`](lib/data/reviews-a.ts) and
  [`lib/data/reviews-b.ts`](lib/data/reviews-b.ts).
- To add a tool: append a `Review` object (see [`lib/types.ts`](lib/types.ts)) — the
  listing, category page, sitemap, llms.txt, and its own page are generated
  automatically.
- 13 categories in [`lib/categories.ts`](lib/categories.ts).

## Pages

- `/` — homepage with quick-answer block, categories, top-rated, editor's picks
- `/reviews` — searchable/filterable grid of all 50 tools
- `/reviews/[slug]` — full review with structured data
- `/categories` and `/categories/[category]` — category hubs
- `/best` — top-3 best-of guides per category
- `/compare` — side-by-side comparison of any two tools
- `/methodology`, `/about` — trust pages

> Note: review content is editorial/illustrative for a realistic, standalone site.
> Verify current pricing/features against each vendor before relying on specifics.
