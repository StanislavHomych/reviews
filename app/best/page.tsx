import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/categories";
import { getReviewsByCategory } from "@/lib/reviews";
import { RatingStars } from "@/components/RatingStars";
import { LogoTile } from "@/components/Logo";
import { CategoryIcon, ArrowRight } from "@/components/icons";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Best-Of Guides — Top SaaS Tools in Every Category (2026)",
  description:
    "Quick best-of guides: the top-rated SaaS tools in each category, from project management and CRM to design, SEO, and automation — ranked by our testing.",
  alternates: { canonical: "/best/" },
};

export default function BestPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Best Of", url: "/best/" },
          ]),
        )}
      />
      <section className="border-b border-ink-200 bg-white">
        <div className="container-tight py-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Best-of guides
          </h1>
          <p className="mt-3 max-w-2xl text-ink-600">
            Short on time? Here are our top three picks in every category, updated
            for 2026. Each pick links to the full review with pricing and analysis.
          </p>
        </div>
      </section>

      <section className="container-tight space-y-12 py-12">
        {categories.map((c) => {
          const top3 = getReviewsByCategory(c.slug).slice(0, 3);
          if (top3.length === 0) return null;
          return (
            <div key={c.slug}>
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-3 text-2xl font-bold text-ink-900">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <CategoryIcon slug={c.slug} className="h-5 w-5" />
                  </span>
                  Best {c.name.toLowerCase()} software
                </h2>
                <Link href={`/categories/${c.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
                  All <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <ol className="mt-5 grid gap-4 md:grid-cols-3">
                {top3.map((r, i) => (
                  <li key={r.slug} className="card relative flex flex-col p-5">
                    <span className="absolute right-4 top-4 text-xs font-bold uppercase tracking-wide text-ink-300">
                      #{i + 1}
                    </span>
                    <div className="flex items-center gap-3">
                      <LogoTile text={r.logoText} color={r.logoColor} size="sm" />
                      <div>
                        <h3 className="font-bold text-ink-900">
                          <Link href={`/reviews/${r.slug}`} className="hover:underline">{r.name}</Link>
                        </h3>
                        <RatingStars rating={r.rating} size="sm" />
                      </div>
                    </div>
                    <p className="mt-3 flex-1 text-sm text-ink-600">{r.tagline}.</p>
                    <p className="mt-3 text-xs font-medium text-ink-500">
                      Best for: {r.bestFor}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </section>
    </>
  );
}
