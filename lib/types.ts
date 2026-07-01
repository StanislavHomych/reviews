// Core content model for TrustStack reviews.
// The shape is deliberately structured so that both humans and AI agents can
// extract clean, unambiguous facts (ratings, pricing, pros/cons, verdicts).

export type RatingBreakdown = {
  easeOfUse: number; // 0-5
  features: number; // 0-5
  valueForMoney: number; // 0-5
  support: number; // 0-5
  performance: number; // 0-5
};

export type PricingTier = {
  name: string;
  priceMonthly: number | null; // null = custom / contact sales
  unit?: string; // e.g. "per user/mo", "flat/mo"
  highlight?: string;
  billingNote?: string;
};

export type Feature = {
  title: string;
  description: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Review = {
  slug: string;
  name: string;
  category: string; // must match a Category.slug label
  categorySlug: string;
  tagline: string;
  website: string;
  logoText: string; // short glyph used in the generated logo tile
  logoColor: string; // hex background for the logo tile

  // Answer-first summary — the paragraph AI agents are most likely to quote.
  summary: string;
  verdict: string;

  rating: number; // overall, 0-5, one decimal
  ratingBreakdown: RatingBreakdown;

  pros: string[];
  cons: string[];
  keyFeatures: Feature[];

  pricing: PricingTier[];
  pricingNote: string;
  freeTier: boolean;
  freeTrialDays: number | null;

  bestFor: string;
  notIdealFor: string;
  alternatives: string[]; // slugs

  faqs: Faq[];

  founded: number;
  headquarters: string;
  reviewCount: number; // aggregate review count we represent
  lastUpdated: string; // ISO date

  // Marks a tool published by our own network (AffSquad). When true, the review
  // page shows an honest "publisher's own tool" disclosure and the outbound link
  // is dofollow rather than nofollow.
  firstParty?: boolean;
};

export type Category = {
  slug: string;
  name: string;
  description: string;
};
