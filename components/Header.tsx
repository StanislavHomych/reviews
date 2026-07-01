import Link from "next/link";
import { site } from "@/lib/site";
import { categories } from "@/lib/categories";
import { CategoryIcon } from "./icons";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/85 backdrop-blur">
      <div className="container-tight flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-black text-white">
            T
          </span>
          <span className="text-lg font-extrabold tracking-tight text-ink-900">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          <Link href="/reviews" className="rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50">
            All Reviews
          </Link>
          <Link href="/categories" className="rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50">
            Categories
          </Link>
          <Link href="/best" className="rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50">
            Best Of
          </Link>
          <Link href="/methodology" className="rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50">
            Methodology
          </Link>
        </nav>

        <Link href="/reviews" className="btn-primary hidden sm:inline-flex">
          Browse tools
        </Link>
      </div>

      <div className="border-t border-ink-100 bg-ink-50/60">
        <div className="container-tight flex gap-1 overflow-x-auto py-2 text-sm">
          {categories.slice(0, 8).map((c) => (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-ink-600 hover:bg-white hover:text-ink-900"
            >
              <CategoryIcon slug={c.slug} className="h-3.5 w-3.5" />
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
