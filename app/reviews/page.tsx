import type { Metadata } from "next";
import Link from "next/link";
import { reviews } from "@/lib/reviews";
import { categories } from "@/lib/categories";
import { ReviewsExplorer } from "@/components/ReviewsExplorer";
import { itemListSchema, breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "All Software Reviews — 50 SaaS Tools Rated & Compared",
  description:
    "Browse all 50 in-depth SaaS software reviews on TrustStack. Filter by category, price, and rating to find the best tool for project management, CRM, marketing, design, and more.",
  alternates: { canonical: "/reviews/" },
};

export default function ReviewsIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          itemListSchema(reviews, "All software reviews on TrustStack"),
        )}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Reviews", url: "/reviews/" },
          ]),
        )}
      />

      <section className="border-b border-ink-200 bg-white">
        <div className="container-tight py-12">
          <nav className="text-sm text-ink-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink-900">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ink-900">Reviews</span>
          </nav>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            All software reviews
          </h1>
          <p className="mt-3 max-w-2xl text-ink-600">
            Every one of our {reviews.length} independent reviews in one place. Use
            the filters to narrow by category, price, or rating and find your next
            tool faster.
          </p>
        </div>
      </section>

      <section className="container-tight py-10">
        <ReviewsExplorer reviews={reviews} categories={categories} />
      </section>
    </>
  );
}
