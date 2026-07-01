import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { reviews, getReview, getAlternatives, getRelated } from "@/lib/reviews";
import { getCategory } from "@/lib/categories";
import { RatingStars } from "@/components/RatingStars";
import { LogoTile } from "@/components/Logo";
import { Check, X, CircleCheck, TriangleAlert, ExternalLink, Star } from "@/components/icons";
import { site } from "@/lib/site";
import {
  reviewSchema,
  faqSchema,
  breadcrumbSchema,
  jsonLd,
} from "@/lib/schema";
import type { Review } from "@/lib/types";

export function generateStaticParams() {
  return reviews.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const review = getReview(params.slug);
  if (!review) return {};
  const title = `${review.name} Review (2026): Pricing, Pros & Cons, Rating`;
  const description = review.summary.slice(0, 155);
  return {
    title,
    description,
    alternates: { canonical: `/reviews/${review.slug}/` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `${site.url}/reviews/${review.slug}/`,
    },
  };
}

const criteria: { key: keyof Review["ratingBreakdown"]; label: string }[] = [
  { key: "easeOfUse", label: "Ease of use" },
  { key: "features", label: "Features" },
  { key: "valueForMoney", label: "Value for money" },
  { key: "support", label: "Support" },
  { key: "performance", label: "Performance" },
];

export default function ReviewPage({ params }: { params: { slug: string } }) {
  const review = getReview(params.slug);
  if (!review) notFound();

  const category = getCategory(review.categorySlug);
  const alternatives = getAlternatives(review);
  const related = getRelated(review);
  const lowestPrice = review.freeTier
    ? 0
    : Math.min(
        ...review.pricing
          .map((p) => p.priceMonthly)
          .filter((p): p is number => p !== null),
      );

  // First-party tools get a dofollow link; third-party reviews stay nofollow.
  const linkRel = review.firstParty
    ? "noopener noreferrer"
    : "noopener noreferrer nofollow";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(reviewSchema(review))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(review))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Reviews", url: "/reviews/" },
            { name: category?.name ?? "Category", url: `/categories/${review.categorySlug}/` },
            { name: review.name, url: `/reviews/${review.slug}/` },
          ]),
        )}
      />

      {/* Header */}
      <section className="border-b border-ink-200 bg-white">
        <div className="container-tight py-10">
          <nav className="text-sm text-ink-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-900">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/reviews" className="hover:text-ink-900">Reviews</Link>
            <span className="mx-2">/</span>
            <Link href={`/categories/${review.categorySlug}`} className="hover:text-ink-900">
              {category?.name}
            </Link>
          </nav>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <LogoTile text={review.logoText} color={review.logoColor} size="lg" />
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                  {review.name} Review
                </h1>
                <p className="mt-1 text-ink-600">{review.tagline}</p>
                <div className="mt-3">
                  <RatingStars rating={review.rating} count={review.reviewCount} size="md" />
                </div>
                {review.firstParty && (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                    Publisher&apos;s own tool — reviewed to the same criteria
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <span className="text-sm text-ink-500">
                {review.freeTier ? "Free plan available" : lowestPrice ? `From $${lowestPrice}/mo` : "Custom pricing"}
              </span>
              <a href={review.website} target="_blank" rel={linkRel} className="btn-primary gap-1.5">
                Visit {review.name} <ExternalLink className="h-4 w-4" />
              </a>
              <span className="text-xs text-ink-400">Updated {formatDate(review.lastUpdated)}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-tight grid gap-10 py-12 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          {/* Answer-first verdict box */}
          <section className="card p-6 sm:p-8" aria-labelledby="verdict">
            <h2 id="verdict" className="text-sm font-semibold uppercase tracking-wide text-brand-600">
              Verdict
            </h2>
            <p className="mt-2 text-lg font-medium text-ink-900">{review.summary}</p>
            <p className="mt-4 prose-review">{review.verdict}</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink-100 pt-6 sm:grid-cols-4">
              <FactItem label="Overall rating" value={`${review.rating.toFixed(1)} / 5`} />
              <FactItem label="Best for" value={review.bestFor.split(" ").slice(0, 4).join(" ") + "…"} />
              <FactItem label="Starting price" value={review.freeTier ? "Free" : lowestPrice ? `$${lowestPrice}/mo` : "Custom"} />
              <FactItem label="Free trial" value={review.freeTrialDays ? `${review.freeTrialDays} days` : review.freeTier ? "Free plan" : "None"} />
            </dl>
          </section>

          {/* Pros & Cons */}
          <section className="mt-10" aria-labelledby="proscons">
            <h2 id="proscons" className="text-2xl font-bold text-ink-900">{review.name} pros and cons</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="card p-6">
                <h3 className="flex items-center gap-2 font-semibold text-emerald-700">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
                    <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={3} />
                  </span>
                  Pros
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {review.pros.map((pro) => (
                    <li key={pro} className="flex gap-2.5 text-sm text-ink-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={2.5} />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-6">
                <h3 className="flex items-center gap-2 font-semibold text-rose-700">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-100">
                    <X className="h-3.5 w-3.5 text-rose-600" strokeWidth={3} />
                  </span>
                  Cons
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {review.cons.map((con) => (
                    <li key={con} className="flex gap-2.5 text-sm text-ink-700">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" strokeWidth={2.5} />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Rating breakdown */}
          <section className="mt-10" aria-labelledby="scores">
            <h2 id="scores" className="text-2xl font-bold text-ink-900">Rating breakdown</h2>
            <p className="mt-1 text-ink-500">How {review.name} scored across our five criteria.</p>
            <div className="card mt-5 divide-y divide-ink-100">
              {criteria.map((c) => {
                const val = review.ratingBreakdown[c.key];
                return (
                  <div key={c.key} className="flex items-center gap-4 p-4">
                    <span className="w-36 shrink-0 text-sm font-medium text-ink-700">{c.label}</span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-ink-100">
                      <div className="h-full rounded-full bg-brand-500" style={{ width: `${(val / 5) * 100}%` }} />
                    </div>
                    <span className="w-10 text-right text-sm font-semibold text-ink-900">{val.toFixed(1)}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Key features */}
          <section className="mt-10" aria-labelledby="features">
            <h2 id="features" className="text-2xl font-bold text-ink-900">Key features</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {review.keyFeatures.map((f) => (
                <div key={f.title} className="card p-5">
                  <h3 className="font-semibold text-ink-900">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-600">{f.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pricing */}
          <section className="mt-10" aria-labelledby="pricing">
            <h2 id="pricing" className="text-2xl font-bold text-ink-900">{review.name} pricing</h2>
            <p className="mt-1 text-ink-500">{review.pricingNote}</p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-ink-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-ink-50 text-ink-600">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Plan</th>
                    <th className="px-4 py-3 font-semibold">Price</th>
                    <th className="px-4 py-3 font-semibold">Highlights</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100 bg-white">
                  {review.pricing.map((tier) => (
                    <tr key={tier.name}>
                      <td className="px-4 py-3 font-semibold text-ink-900">{tier.name}</td>
                      <td className="px-4 py-3 text-ink-700">
                        {tier.priceMonthly === null
                          ? "Custom"
                          : tier.priceMonthly === 0
                            ? "Free"
                            : `$${tier.priceMonthly}`}
                        {tier.unit && tier.priceMonthly !== null && (
                          <span className="text-ink-400"> {tier.unit}</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-ink-600">{tier.highlight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Who it's for */}
          <section className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="card p-6">
              <h3 className="flex items-center gap-2 font-semibold text-ink-900">
                <CircleCheck className="h-5 w-5 text-emerald-500" /> Best for
              </h3>
              <p className="mt-2 text-sm text-ink-600">{review.bestFor}</p>
            </div>
            <div className="card p-6">
              <h3 className="flex items-center gap-2 font-semibold text-ink-900">
                <TriangleAlert className="h-5 w-5 text-amber-500" /> Not ideal for
              </h3>
              <p className="mt-2 text-sm text-ink-600">{review.notIdealFor}</p>
            </div>
          </section>

          {/* FAQ */}
          <section className="mt-10" aria-labelledby="faq">
            <h2 id="faq" className="text-2xl font-bold text-ink-900">
              Frequently asked questions about {review.name}
            </h2>
            <div className="mt-5 space-y-4">
              {review.faqs.map((f) => (
                <details key={f.question} className="card group p-5" open>
                  <summary className="cursor-pointer list-none font-semibold text-ink-900 marker:hidden">
                    {f.question}
                  </summary>
                  <p className="mt-2 text-sm text-ink-600">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Alternatives */}
          {alternatives.length > 0 && (
            <section className="mt-10" aria-labelledby="alts">
              <h2 id="alts" className="text-2xl font-bold text-ink-900">{review.name} alternatives</h2>
              <div className="mt-5 grid gap-3">
                {alternatives.map((alt) => (
                  <Link key={alt.slug} href={`/reviews/${alt.slug}`} className="card flex items-center gap-4 p-4 hover:bg-ink-50">
                    <LogoTile text={alt.logoText} color={alt.logoColor} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-ink-900">{alt.name}</p>
                      <p className="truncate text-sm text-ink-500">{alt.tagline}</p>
                    </div>
                    <RatingStars rating={alt.rating} size="sm" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-40 lg:self-start">
          <div className="card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">At a glance</h2>
            <div className="mt-4 text-4xl font-extrabold text-ink-900">{review.rating.toFixed(1)}<span className="text-lg text-ink-400"> / 5</span></div>
            <div className="mt-2"><RatingStars rating={review.rating} showValue={false} /></div>
            <dl className="mt-5 space-y-3 border-t border-ink-100 pt-5 text-sm">
              <SideFact label="Category" value={category?.name ?? review.category} />
              <SideFact label="Starting price" value={review.freeTier ? "Free plan" : lowestPrice ? `$${lowestPrice}/mo` : "Custom"} />
              <SideFact label="Free trial" value={review.freeTrialDays ? `${review.freeTrialDays} days` : "—"} />
              <SideFact label="Founded" value={String(review.founded)} />
              <SideFact label="HQ" value={review.headquarters} />
            </dl>
            <a href={review.website} target="_blank" rel={linkRel} className="btn-primary mt-6 w-full gap-1.5">
              Visit website <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {related.length > 0 && (
            <div className="card p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">
                More in {category?.name}
              </h2>
              <ul className="mt-4 space-y-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/reviews/${r.slug}`} className="flex items-center gap-3 hover:opacity-80">
                      <LogoTile text={r.logoText} color={r.logoColor} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink-900">{r.name}</p>
                        <p className="flex items-center gap-1 text-xs text-ink-500">
                          {r.rating.toFixed(1)}
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}

function FactItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-ink-400">{label}</dt>
      <dd className="mt-1 text-sm font-semibold text-ink-900">{value}</dd>
    </div>
  );
}

function SideFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-ink-500">{label}</dt>
      <dd className="text-right font-medium text-ink-900">{value}</dd>
    </div>
  );
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[m - 1]} ${d}, ${y}`;
}
