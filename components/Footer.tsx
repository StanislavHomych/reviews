import Link from "next/link";
import { site } from "@/lib/site";
import { categories } from "@/lib/categories";

export function Footer() {
  const year = 2026;
  return (
    <footer className="mt-20 border-t border-ink-200 bg-white">
      <div className="container-tight grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-black text-white">
              T
            </span>
            <span className="text-lg font-extrabold text-ink-900">{site.name}</span>
          </div>
          <p className="mt-3 text-sm text-ink-500">{site.tagline}. Independent, reader-supported research.</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink-900">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-600">
            <li><Link href="/reviews" className="hover:text-ink-900">All reviews</Link></li>
            <li><Link href="/categories" className="hover:text-ink-900">Categories</Link></li>
            <li><Link href="/best" className="hover:text-ink-900">Best-of guides</Link></li>
            <li><Link href="/compare" className="hover:text-ink-900">Compare tools</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink-900">Categories</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-600">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="hover:text-ink-900">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink-900">About</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-600">
            <li><Link href="/about" className="hover:text-ink-900">About us</Link></li>
            <li><Link href="/methodology" className="hover:text-ink-900">Review methodology</Link></li>
            <li><a href="/llms.txt" className="hover:text-ink-900">llms.txt</a></li>
            <li><a href="/sitemap.xml" className="hover:text-ink-900">Sitemap</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-100">
        <div className="container-tight flex flex-col items-start justify-between gap-2 py-6 text-xs text-ink-500 sm:flex-row sm:items-center">
          <p>© {year} {site.legalName}. Reviews reflect editorial opinion at the time of publishing.</p>
          <p>Some links may be affiliate links; this never affects our ratings or verdicts.</p>
        </div>
      </div>
    </footer>
  );
}
