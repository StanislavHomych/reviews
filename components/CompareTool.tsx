"use client";

import { useState } from "react";
import Link from "next/link";
import type { Review } from "@/lib/types";
import { RatingStars } from "./RatingStars";
import { LogoTile } from "./Logo";

function lowest(r: Review) {
  if (r.freeTier) return "Free";
  const p = r.pricing
    .map((t) => t.priceMonthly)
    .filter((x): x is number => x !== null)
    .sort((a, b) => a - b)[0];
  return p ? `$${p}/mo` : "Custom";
}

const rows: { label: string; get: (r: Review) => React.ReactNode }[] = [
  { label: "Overall rating", get: (r) => <RatingStars rating={r.rating} size="sm" /> },
  { label: "Category", get: (r) => r.category },
  { label: "Starting price", get: (r) => lowest(r) },
  { label: "Free trial", get: (r) => (r.freeTrialDays ? `${r.freeTrialDays} days` : r.freeTier ? "Free plan" : "None") },
  { label: "Ease of use", get: (r) => r.ratingBreakdown.easeOfUse.toFixed(1) },
  { label: "Features", get: (r) => r.ratingBreakdown.features.toFixed(1) },
  { label: "Value for money", get: (r) => r.ratingBreakdown.valueForMoney.toFixed(1) },
  { label: "Support", get: (r) => r.ratingBreakdown.support.toFixed(1) },
  { label: "Best for", get: (r) => <span className="text-sm">{r.bestFor}</span> },
  { label: "Founded", get: (r) => String(r.founded) },
];

export function CompareTool({ reviews }: { reviews: Review[] }) {
  const sorted = [...reviews].sort((a, b) => a.name.localeCompare(b.name));
  const [aSlug, setA] = useState(sorted[0]?.slug);
  const [bSlug, setB] = useState(sorted[1]?.slug);

  const a = reviews.find((r) => r.slug === aSlug)!;
  const b = reviews.find((r) => r.slug === bSlug)!;

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {[[aSlug, setA] as const, [bSlug, setB] as const].map(([val, set], idx) => (
          <select
            key={idx}
            value={val}
            onChange={(e) => set(e.target.value)}
            className="w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm font-medium text-ink-900 focus:border-brand-400 focus:outline-none"
            aria-label={idx === 0 ? "First tool" : "Second tool"}
          >
            {sorted.map((r) => (
              <option key={r.slug} value={r.slug}>{r.name}</option>
            ))}
          </select>
        ))}
      </div>

      {a && b && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-ink-200 bg-white">
          <div className="grid grid-cols-3 border-b border-ink-200 bg-ink-50">
            <div className="p-4 text-sm font-semibold text-ink-500">Comparison</div>
            {[a, b].map((r) => (
              <div key={r.slug} className="flex flex-col items-center gap-2 border-l border-ink-200 p-4 text-center">
                <LogoTile text={r.logoText} color={r.logoColor} />
                <Link href={`/reviews/${r.slug}`} className="font-bold text-ink-900 hover:underline">
                  {r.name}
                </Link>
              </div>
            ))}
          </div>
          {rows.map((row) => (
            <div key={row.label} className="grid grid-cols-3 border-b border-ink-100 last:border-0">
              <div className="p-4 text-sm font-medium text-ink-600">{row.label}</div>
              <div className="border-l border-ink-100 p-4 text-sm text-ink-900">{row.get(a)}</div>
              <div className="border-l border-ink-100 p-4 text-sm text-ink-900">{row.get(b)}</div>
            </div>
          ))}
          <div className="grid grid-cols-3">
            <div className="p-4" />
            {[a, b].map((r) => (
              <div key={r.slug} className="border-l border-ink-100 p-4">
                <Link href={`/reviews/${r.slug}`} className="btn-ghost w-full text-xs">Read review</Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
