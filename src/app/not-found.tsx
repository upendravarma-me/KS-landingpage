import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-black">
      <section className="mx-auto flex max-w-6xl flex-col items-start px-6 pt-24 pb-16">
        <p className="text-sm font-medium tracking-wide text-black">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-black md:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-2xl text-black">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-black/80"
          >
            Go Home
          </Link>
          <Link
            href="/docs"
            className="rounded-lg border border-black/20 px-6 py-3 text-sm font-medium text-black transition-colors duration-200 hover:bg-black/5"
          >
            Docs
          </Link>
        </div>
      </section>
    </div>
  );
}
