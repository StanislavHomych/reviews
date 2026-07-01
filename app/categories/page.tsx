import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/categories";
import { getReviewsByCategory } from "@/lib/reviews";
import { CategoryIcon, ArrowRight } from "@/components/icons";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Software Categories — Browse SaaS Tools by Type",
  description:
    "Browse TrustStack's software reviews by category: project management, CRM, email marketing, design, SEO, automation, and more.",
  alternates: { canonical: "/categories/" },
};

export default function CategoriesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Categories", url: "/categories/" },
          ]),
        )}
      />
      <section className="border-b border-ink-200 bg-white">
        <div className="container-tight py-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Software categories
          </h1>
          <p className="mt-3 max-w-2xl text-ink-600">
            Explore our reviews grouped by what the tools do. Each category page
            ranks the options we&apos;ve tested by overall rating.
          </p>
        </div>
      </section>

      <section className="container-tight py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const count = getReviewsByCategory(c.slug).length;
            return (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}`}
                className="card flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <CategoryIcon slug={c.slug} className="h-6 w-6" />
                </span>
                <h2 className="mt-3 text-lg font-bold text-ink-900">{c.name}</h2>
                <p className="mt-1.5 flex-1 text-sm text-ink-600">{c.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                  {count} {count === 1 ? "review" : "reviews"} <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
