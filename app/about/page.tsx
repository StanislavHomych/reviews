import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { siteStats } from "@/lib/reviews";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About TrustStack — Independent Software Reviews",
  description:
    "TrustStack is an independent software review publication. Learn who we are, how we stay independent, and how to reach the editorial team.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const stats = siteStats();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "About", url: "/about/" },
          ]),
        )}
      />
      <section className="border-b border-ink-200 bg-white">
        <div className="container-tight py-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            About {site.name}
          </h1>
          <p className="mt-3 max-w-2xl text-ink-600">{site.tagline}.</p>
        </div>
      </section>

      <section className="container-tight max-w-3xl py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat value={String(stats.totalReviews)} label="Tools reviewed" />
          <Stat value={`${stats.totalAggregatedRatings.toLocaleString()}+`} label="Data points analyzed" />
          <Stat value={String(2026 - site.founded)} label="Years reviewing software" />
        </div>

        <div className="prose-review mt-10 space-y-6">
          <p>
            {site.name} is an independent publication that helps teams and
            individuals choose the right software. We started in {site.founded}{" "}
            because buying SaaS had become overwhelming: too many tools, too much
            marketing, and not enough honest, structured comparison.
          </p>
          <p>
            We review {stats.totalReviews} tools across 13 categories, from project
            management and CRM to design, SEO, and automation. Every review follows
            the same{" "}
            <Link href="/methodology" className="text-brand-700 hover:underline">
              methodology
            </Link>{" "}
            so our scores are comparable and repeatable.
          </p>
          <h2 className="text-2xl font-bold text-ink-900">How we stay independent</h2>
          <p>
            We make money through affiliate links, not paid placements. A vendor can
            never buy a higher score, a better ranking, or a more favorable verdict.
            When we recommend a tool, it is because it earned the recommendation in
            testing. Read more in our{" "}
            <Link href="/methodology" className="text-brand-700 hover:underline">methodology</Link>.
          </p>
          <h2 className="text-2xl font-bold text-ink-900">Get in touch</h2>
          <p>
            Spot an out-of-date price or disagree with a rating? We want to know.
            Contact the editorial team at{" "}
            <span className="font-medium text-ink-900">editorial@truststack.reviews</span>.
          </p>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="card p-6 text-center">
      <div className="text-3xl font-extrabold text-ink-900">{value}</div>
      <div className="mt-1 text-sm text-ink-500">{label}</div>
    </div>
  );
}
