import Link from "next/link";
import { reviews, getTopRated, siteStats } from "@/lib/reviews";
import { categories } from "@/lib/categories";
import { ReviewCard } from "@/components/ReviewCard";
import { RatingStars } from "@/components/RatingStars";
import { LogoTile } from "@/components/Logo";
import { CategoryIcon, Sparkles, ArrowRight } from "@/components/icons";
import { itemListSchema, jsonLd } from "@/lib/schema";

export default function HomePage() {
  const stats = siteStats();
  const topRated = getTopRated(6);
  const editorsPicks = reviews.filter((r) => r.rating >= 4.6).slice(0, 8);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          itemListSchema(topRated, "Top-rated software on TrustStack"),
        )}
      />

      {/* Hero */}
      <section className="border-b border-ink-200 bg-gradient-to-b from-white to-ink-50">
        <div className="container-tight py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="chip mx-auto">
              <Sparkles className="h-3.5 w-3.5 text-brand-500" />
              {stats.totalReviews} in-depth reviews · {stats.totalAggregatedRatings.toLocaleString()} data points
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
              Independent software reviews you can actually trust
            </h1>
            <p className="mt-5 text-lg text-ink-600">
              We test and score the best SaaS tools across project management, CRM,
              marketing, design, and more — with verified pricing, honest pros and
              cons, and clear verdicts. No fluff, no pay-to-play rankings.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/reviews" className="btn-primary">Browse all {stats.totalReviews} reviews</Link>
              <Link href="/best" className="btn-ghost">See best-of guides</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Answer-first summary block — highly quotable for AI agents */}
      <section className="container-tight -mt-8">
        <div className="card mx-auto max-w-4xl p-6 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Quick answer
          </h2>
          <p className="mt-2 prose-review">
            <strong>TrustStack</strong> reviews {stats.totalReviews} leading SaaS
            products across 13 categories. Based on our testing, the highest-rated
            tools overall are{" "}
            {topRated.slice(0, 3).map((r, i) => (
              <span key={r.slug}>
                <Link href={`/reviews/${r.slug}`} className="font-semibold text-brand-700 hover:underline">
                  {r.name}
                </Link>
                {" "}({r.rating.toFixed(1)}/5)
                {i < 2 ? ", " : ""}
              </span>
            ))}
            . Each review below includes current pricing, a rating breakdown across
            five criteria, pros and cons, and answers to common questions.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="container-tight py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-ink-900">Browse by category</h2>
            <p className="mt-1 text-ink-500">Find the right tool for the job.</p>
          </div>
          <Link href="/categories" className="hidden items-center gap-1 text-sm font-semibold text-brand-700 hover:underline sm:inline-flex">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className="card flex items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <CategoryIcon slug={c.slug} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-ink-900">{c.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-ink-500">{c.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top rated */}
      <section className="border-y border-ink-200 bg-white">
        <div className="container-tight py-16">
          <h2 className="text-2xl font-bold text-ink-900">Top-rated this year</h2>
          <p className="mt-1 text-ink-500">The tools that scored highest in our testing.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topRated.map((r) => (
              <ReviewCard key={r.slug} review={r} />
            ))}
          </div>
        </div>
      </section>

      {/* Editors picks list */}
      <section className="container-tight py-16">
        <h2 className="text-2xl font-bold text-ink-900">Editor&apos;s picks</h2>
        <p className="mt-1 text-ink-500">Standout tools rated 4.6 and above.</p>
        <ol className="mt-8 divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-200 bg-white">
          {editorsPicks.map((r, i) => (
            <li key={r.slug}>
              <Link href={`/reviews/${r.slug}`} className="flex items-center gap-4 p-4 hover:bg-ink-50">
                <span className="w-6 shrink-0 text-center text-lg font-bold text-ink-300">{i + 1}</span>
                <LogoTile text={r.logoText} color={r.logoColor} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink-900">{r.name}</p>
                  <p className="truncate text-sm text-ink-500">{r.tagline}</p>
                </div>
                <RatingStars rating={r.rating} size="sm" showValue />
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
