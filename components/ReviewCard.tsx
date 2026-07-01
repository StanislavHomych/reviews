import Link from "next/link";
import type { Review } from "@/lib/types";
import { RatingStars } from "./RatingStars";
import { LogoTile } from "./Logo";

function priceLabel(review: Review) {
  if (review.freeTier) return "Free plan available";
  const lowest = review.pricing
    .map((p) => p.priceMonthly)
    .filter((p): p is number => p !== null)
    .sort((a, b) => a - b)[0];
  return lowest ? `From $${lowest}/mo` : "Custom pricing";
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="card group relative flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start gap-4">
        <LogoTile text={review.logoText} color={review.logoColor} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-lg font-bold text-ink-900">
              <Link href={`/reviews/${review.slug}`} className="after:absolute after:inset-0">
                {review.name}
              </Link>
            </h3>
          </div>
          <p className="mt-0.5 truncate text-sm text-ink-500">{review.category}</p>
        </div>
      </div>

      <p className="mt-4 line-clamp-3 text-sm text-ink-600">{review.tagline}. {review.summary.split(". ")[1]}.</p>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between">
          <RatingStars rating={review.rating} count={review.reviewCount} size="sm" />
          <span className="chip text-xs">{priceLabel(review)}</span>
        </div>
      </div>
    </article>
  );
}
