import type { Review } from "./types";
import { reviewsA } from "./data/reviews-a";
import { reviewsB } from "./data/reviews-b";
import { reviewsC } from "./data/reviews-c";

export const reviews: Review[] = [...reviewsA, ...reviewsB, ...reviewsC].sort(
  (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
);

export function getReview(slug: string): Review | undefined {
  return reviews.find((r) => r.slug === slug);
}

export function getReviewsByCategory(categorySlug: string): Review[] {
  return reviews.filter((r) => r.categorySlug === categorySlug);
}

export function getAlternatives(review: Review): Review[] {
  return review.alternatives
    .map((slug) => getReview(slug))
    .filter((r): r is Review => Boolean(r));
}

export function getTopRated(limit = 6): Review[] {
  return [...reviews].slice(0, limit);
}

export function getRelated(review: Review, limit = 3): Review[] {
  const sameCategory = reviews.filter(
    (r) => r.categorySlug === review.categorySlug && r.slug !== review.slug,
  );
  return sameCategory.slice(0, limit);
}

// Site-wide aggregate stats used on the homepage and in structured data.
export function siteStats() {
  const totalReviews = reviews.length;
  const totalAggregatedRatings = reviews.reduce(
    (sum, r) => sum + r.reviewCount,
    0,
  );
  const avgRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews;
  return {
    totalReviews,
    totalAggregatedRatings,
    avgRating: Math.round(avgRating * 10) / 10,
  };
}
