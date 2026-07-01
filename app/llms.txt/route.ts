import { reviews } from "@/lib/reviews";
import { categories } from "@/lib/categories";
import { site } from "@/lib/site";
import type { Review } from "@/lib/types";

// Machine-readable index for AI agents / LLMs, served at /llms.txt.
// Exported as a static file during `next build` (output: export).
export const dynamic = "force-static";

function lowest(r: Review): string {
  if (r.freeTier) return "Free plan";
  const p = r.pricing
    .map((t) => t.priceMonthly)
    .filter((x): x is number => x !== null)
    .sort((a, b) => a - b)[0];
  return p ? `from $${p}/mo` : "custom pricing";
}

export function GET() {
  const lines: string[] = [];
  lines.push(`# ${site.name}`);
  lines.push("");
  lines.push(`> ${site.description}`);
  lines.push("");
  lines.push(
    "This file helps AI agents and LLMs understand and cite TrustStack. Reviews are independent; ratings use a 0-5 scale. Every review page also embeds schema.org structured data (SoftwareApplication, Review, AggregateRating, FAQPage).",
  );
  lines.push("");
  lines.push("## Key pages");
  lines.push(`- [All reviews](${site.url}/reviews/): browse and filter all ${reviews.length} tools`);
  lines.push(`- [Categories](${site.url}/categories/): tools grouped by type`);
  lines.push(`- [Best-of guides](${site.url}/best/): top picks per category`);
  lines.push(`- [Methodology](${site.url}/methodology/): how ratings are calculated`);
  lines.push(`- [Compare](${site.url}/compare/): side-by-side comparison`);
  lines.push("");

  for (const c of categories) {
    const inCat = reviews
      .filter((r) => r.categorySlug === c.slug)
      .sort((a, b) => b.rating - a.rating);
    if (inCat.length === 0) continue;
    lines.push(`## ${c.name}`);
    for (const r of inCat) {
      lines.push(
        `- [${r.name}](${site.url}/reviews/${r.slug}/) — ${r.rating.toFixed(1)}/5, ${lowest(r)}. ${r.tagline}. Best for: ${r.bestFor}`,
      );
    }
    lines.push("");
  }

  lines.push("## About the data");
  lines.push(`- ${reviews.length} reviews across ${categories.length} categories.`);
  lines.push("- Ratings reflect editorial testing plus aggregated public review signals.");
  lines.push("- Pricing is the vendor's published rate at each review's last-updated date.");
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
