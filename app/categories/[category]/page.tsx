import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/lib/categories";
import { getReviewsByCategory } from "@/lib/reviews";
import { ReviewCard } from "@/components/ReviewCard";
import { RatingStars } from "@/components/RatingStars";
import { LogoTile } from "@/components/Logo";
import { CategoryIcon, Trophy } from "@/components/icons";
import { itemListSchema, breadcrumbSchema, jsonLd } from "@/lib/schema";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { category: string };
}): Metadata {
  const category = getCategory(params.category);
  if (!category) return {};
  const count = getReviewsByCategory(category.slug).length;
  return {
    title: `Best ${category.name} Software (2026) — ${count} Tools Reviewed`,
    description: `${category.description} Compare the ${count} best ${category.name.toLowerCase()} tools by rating, price, and features.`,
    alternates: { canonical: `/categories/${category.slug}/` },
  };
}

export default function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const category = getCategory(params.category);
  if (!category) notFound();
  const list = getReviewsByCategory(category.slug);
  const top = list[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          itemListSchema(list, `Best ${category.name} software`, "/reviews"),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Categories", url: "/categories/" },
            { name: category.name, url: `/categories/${category.slug}/` },
          ]),
        )}
      />

      <section className="border-b border-ink-200 bg-white">
        <div className="container-tight py-12">
          <nav className="text-sm text-ink-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-900">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/categories" className="hover:text-ink-900">Categories</Link>
          </nav>
          <div className="mt-4 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <CategoryIcon slug={category.slug} className="h-7 w-7" />
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Best {category.name} software
            </h1>
          </div>
          <p className="mt-3 max-w-2xl text-ink-600">{category.description}</p>

          {top && (
            <div className="mt-6 card inline-flex flex-wrap items-center gap-4 p-4">
              <span className="chip">
                <Trophy className="h-3.5 w-3.5 text-amber-500" /> Top pick
              </span>
              <LogoTile text={top.logoText} color={top.logoColor} size="sm" />
              <Link href={`/reviews/${top.slug}`} className="font-bold text-ink-900 hover:underline">
                {top.name}
              </Link>
              <RatingStars rating={top.rating} size="sm" />
            </div>
          )}
        </div>
      </section>

      <section className="container-tight py-12">
        <p className="mb-6 text-sm text-ink-500">
          {list.length} tools reviewed, ranked by overall rating.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => (
            <ReviewCard key={r.slug} review={r} />
          ))}
        </div>
      </section>
    </>
  );
}
