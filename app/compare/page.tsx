import type { Metadata } from "next";
import { reviews } from "@/lib/reviews";
import { CompareTool } from "@/components/CompareTool";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Compare Software Side by Side — TrustStack",
  description:
    "Compare any two SaaS tools side by side: ratings, pricing, ease of use, features, support, and who each is best for.",
  alternates: { canonical: "/compare/" },
};

export default function ComparePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Compare", url: "/compare/" },
          ]),
        )}
      />
      <section className="border-b border-ink-200 bg-white">
        <div className="container-tight py-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Compare tools side by side
          </h1>
          <p className="mt-3 max-w-2xl text-ink-600">
            Pick any two tools to see their ratings, pricing, and strengths in a
            single view. Great for narrowing a shortlist.
          </p>
        </div>
      </section>
      <section className="container-tight py-12">
        <CompareTool reviews={reviews} />
      </section>
    </>
  );
}
