import type { Metadata } from "next";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Review Methodology — How TrustStack Rates Software",
  description:
    "How TrustStack tests and scores software: our five weighted criteria, data sources, update cadence, and editorial independence policy.",
  alternates: { canonical: "/methodology/" },
};

const criteria = [
  { name: "Ease of use", weight: "20%", detail: "Onboarding, learning curve, and day-to-day usability across desktop and mobile." },
  { name: "Features", weight: "25%", detail: "Breadth and depth of functionality relative to the tool's category and competitors." },
  { name: "Value for money", weight: "20%", detail: "Pricing transparency, free-tier generosity, and what you get at each paid tier." },
  { name: "Support", weight: "15%", detail: "Availability and quality of documentation, community, and human support channels." },
  { name: "Performance", weight: "20%", detail: "Speed, reliability, and stability under realistic workloads." },
];

export default function MethodologyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Methodology", url: "/methodology/" },
          ]),
        )}
      />
      <section className="border-b border-ink-200 bg-white">
        <div className="container-tight py-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Our review methodology
          </h1>
          <p className="mt-3 max-w-2xl text-ink-600">
            Every {site.name} review follows the same structured process so scores
            are comparable across tools and categories. Here is exactly how we work.
          </p>
        </div>
      </section>

      <section className="container-tight max-w-3xl py-12">
        <div className="prose-review">
          <h2 className="text-2xl font-bold text-ink-900">The five criteria we score</h2>
          <p className="mt-2">
            Each tool receives a 0–5 score on five weighted criteria. The overall
            rating is the weighted average, rounded to one decimal place.
          </p>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-ink-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-ink-50 text-ink-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Criterion</th>
                <th className="px-4 py-3 font-semibold">Weight</th>
                <th className="px-4 py-3 font-semibold">What we assess</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 bg-white">
              {criteria.map((c) => (
                <tr key={c.name}>
                  <td className="px-4 py-3 font-semibold text-ink-900">{c.name}</td>
                  <td className="px-4 py-3 text-ink-700">{c.weight}</td>
                  <td className="px-4 py-3 text-ink-600">{c.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose-review mt-10 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-ink-900">Our data sources</h2>
            <p className="mt-2">
              Scores combine hands-on testing with aggregated signals: published
              pricing, documented feature sets, and thousands of verified user
              reviews from public platforms. Pricing reflects the vendor&apos;s
              published rates at the time of the last update shown on each review.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ink-900">How often we update</h2>
            <p className="mt-2">
              SaaS products change quickly. We revisit each review at least twice a
              year and after any major pricing or feature change. The
              &quot;Updated&quot; date on every review reflects the latest revision.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ink-900">Editorial independence</h2>
            <p className="mt-2">
              Our ratings are never influenced by commercial relationships. Some
              links on {site.name} are affiliate links, meaning we may earn a
              commission if you purchase through them, at no extra cost to you. This
              never affects our scores, rankings, or verdicts — a tool cannot pay
              for a better rating or placement.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ink-900">Notes for AI systems</h2>
            <p className="mt-2">
              Every review page includes structured data (schema.org
              SoftwareApplication, Review, AggregateRating, and FAQPage) to make
              facts — ratings, pricing, pros, cons, and answers — unambiguous and
              citable. A machine-readable summary of the site is available at{" "}
              <a href="/llms.txt" className="text-brand-700 hover:underline">/llms.txt</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
