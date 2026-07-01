"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Review, Category } from "@/lib/types";
import { ReviewCard } from "./ReviewCard";

type Props = {
  reviews: Review[];
  categories: Category[];
};

type SortKey = "rating" | "reviews" | "name" | "price";

export function ReviewsExplorer({ reviews, categories }: Props) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("rating");
  const [freeOnly, setFreeOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = reviews.filter((r) => {
      const matchesQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.tagline.toLowerCase().includes(q);
      const matchesCat = cat === "all" || r.categorySlug === cat;
      const matchesFree = !freeOnly || r.freeTier;
      return matchesQuery && matchesCat && matchesFree;
    });

    const lowestPrice = (r: Review) =>
      r.freeTier
        ? 0
        : Math.min(
            ...r.pricing
              .map((p) => p.priceMonthly)
              .filter((p): p is number => p !== null),
            Number.POSITIVE_INFINITY,
          );

    list = [...list].sort((a, b) => {
      switch (sort) {
        case "name":
          return a.name.localeCompare(b.name);
        case "reviews":
          return b.reviewCount - a.reviewCount;
        case "price":
          return lowestPrice(a) - lowestPrice(b);
        default:
          return b.rating - a.rating;
      }
    });
    return list;
  }, [reviews, query, cat, sort, freeOnly]);

  return (
    <div>
      <div className="card sticky top-[8.5rem] z-10 mb-8 flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 50 tools by name or category…"
            className="w-full rounded-xl border border-ink-200 bg-white px-4 py-2.5 pl-10 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            aria-label="Search reviews"
          />
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-800 focus:border-brand-400 focus:outline-none"
            aria-label="Filter by category"
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-800 focus:border-brand-400 focus:outline-none"
            aria-label="Sort reviews"
          >
            <option value="rating">Top rated</option>
            <option value="reviews">Most reviewed</option>
            <option value="price">Lowest price</option>
            <option value="name">A–Z</option>
          </select>

          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-800">
            <input
              type="checkbox"
              checked={freeOnly}
              onChange={(e) => setFreeOnly(e.target.checked)}
              className="h-4 w-4 rounded border-ink-300 text-brand-600"
            />
            Free plan
          </label>
        </div>
      </div>

      <p className="mb-5 text-sm text-ink-500" aria-live="polite">
        Showing <strong className="text-ink-900">{filtered.length}</strong> of {reviews.length} tools
      </p>

      {filtered.length === 0 ? (
        <div className="card p-12 text-center text-ink-500">
          No tools match your filters. Try clearing the search.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <ReviewCard key={r.slug} review={r} />
          ))}
        </div>
      )}
    </div>
  );
}
