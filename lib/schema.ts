import type { Review } from "./types";
import { site } from "./site";
import { getCategory } from "./categories";

// JSON-LD builders. These structured-data blocks are what lets AI agents and
// search engines extract facts (ratings, prices, pros/cons, Q&A) unambiguously.

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    description: site.description,
    foundingDate: String(site.founded),
    sameAs: site.sameAs,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.url}`,
    })),
  };
}

// The primary review-page schema: SoftwareApplication with an embedded Review,
// AggregateRating, offers, and pros/cons. Broadly supported by search and AI.
export function reviewSchema(review: Review) {
  const category = getCategory(review.categorySlug);
  const lowPrice = Math.min(
    ...review.pricing
      .map((p) => p.priceMonthly)
      .filter((p): p is number => p !== null),
    review.freeTier ? 0 : Infinity,
  );

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${site.url}/reviews/${review.slug}/#software`,
    name: review.name,
    applicationCategory: category?.name ?? review.category,
    operatingSystem: "Web, iOS, Android",
    url: review.website,
    description: review.summary,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: Number.isFinite(lowPrice) ? lowPrice : undefined,
      offerCount: review.pricing.length,
      offers: review.pricing.map((tier) => ({
        "@type": "Offer",
        name: tier.name,
        price: tier.priceMonthly ?? undefined,
        priceCurrency: "USD",
        description: tier.highlight,
      })),
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1,
      ratingCount: review.reviewCount,
    },
    review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5,
        worstRating: 1,
      },
      author: { "@type": "Organization", name: site.authorName },
      publisher: { "@id": `${site.url}/#organization` },
      datePublished: review.lastUpdated,
      dateModified: review.lastUpdated,
      name: `${review.name} Review`,
      reviewBody: review.verdict,
      positiveNotes: {
        "@type": "ItemList",
        itemListElement: review.pros.map((pro, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: pro,
        })),
      },
      negativeNotes: {
        "@type": "ItemList",
        itemListElement: review.cons.map((con, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: con,
        })),
      },
    },
  };
}

export function faqSchema(review: Review) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: review.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function itemListSchema(
  reviews: Review[],
  listName: string,
  basePath = "/reviews",
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    numberOfItems: reviews.length,
    itemListElement: reviews.map((review, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site.url}${basePath}/${review.slug}/`,
      name: review.name,
    })),
  };
}

// Small helper to safely embed JSON-LD without React escaping the angle brackets.
export function jsonLd(data: unknown) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}
