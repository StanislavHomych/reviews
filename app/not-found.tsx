import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-tight flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-6xl font-black text-brand-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-ink-900">Page not found</h1>
      <p className="mt-2 max-w-md text-ink-600">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Try
        browsing our reviews instead.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-ghost">Go home</Link>
        <Link href="/reviews" className="btn-primary">Browse reviews</Link>
      </div>
    </section>
  );
}
