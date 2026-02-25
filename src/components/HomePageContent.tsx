import Link from "next/link";

export default function HomePageContent() {
  const providers = [
    "Claude",
    "OpenAI",
    "Gemini",
    "OpenRouter",
    "Qwen",
    "Copilot",
    "DeepSeek",
    "Ollama",
  ];

  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 pt-28 pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
              Browser automation for developer workflows.
            </h1>
            <p className="mt-6 text-lg leading-8">
              Kernel Sphere is an open-source, DOM-native SDK built on Playwright.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/docs"
                className="rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-black/80"
              >
                Read the Docs
              </Link>
              <a
                href="https://github.com/kernelsphere"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-black/20 px-6 py-3 text-sm font-medium transition-colors duration-200 hover:bg-black/5"
              >
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <p className="text-sm font-medium text-black/60">Models and Providers</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Runs locally with any model or provider.
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {providers.map((provider) => (
            <span
              key={provider}
              className="rounded-full border border-black/15 px-4 py-2 text-sm font-medium"
            >
              {provider}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-3xl font-semibold tracking-tight">How It Works</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-black/10 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-black/60">1. Observe</p>
            <p className="mt-2 text-sm leading-6">
              Capture page context, DOM state, and task inputs before acting.
            </p>
          </div>
          <div className="rounded-xl border border-black/10 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-black/60">2. Plan</p>
            <p className="mt-2 text-sm leading-6">
              Resolve target elements and action sequence using explicit execution rules.
            </p>
          </div>
          <div className="rounded-xl border border-black/10 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-black/60">3. Execute</p>
            <p className="mt-2 text-sm leading-6">
              Run actions through Playwright with controlled timing and retry policy.
            </p>
          </div>
          <div className="rounded-xl border border-black/10 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-black/60">4. Verify</p>
            <p className="mt-2 text-sm leading-6">
              Validate outcomes, store artifacts, and return structured results.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-3xl font-semibold tracking-tight">Use Cases</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          <li className="rounded-xl border border-black/10 p-5 text-sm leading-6">
            Log in to partner portals and download invoices on a fixed schedule.
          </li>
          <li className="rounded-xl border border-black/10 p-5 text-sm leading-6">
            Check order and shipment status across vendor dashboards and sync updates.
          </li>
          <li className="rounded-xl border border-black/10 p-5 text-sm leading-6">
            Run regression workflows on critical UI paths with full artifact capture.
          </li>
          <li className="rounded-xl border border-black/10 p-5 text-sm leading-6">
            Automate back-office tasks such as form entry and account provisioning.
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-3xl font-semibold tracking-tight">Open Source</h2>
        <p className="mt-5 max-w-4xl text-base leading-7">
          Kernel Sphere is open source and maintained in public. Contributions are welcome across
          SDK features, docs, examples, and bug reports.
        </p>
      </section>
      
    </main>
  );
}
