import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-4">
        <div>
          <p className="text-base font-semibold">Kernel Sphere</p>
          <p className="mt-3 text-sm leading-6 text-black/70">
            DOM-native browser agent.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold">Product</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/docs" className="transition-colors duration-200 hover:text-black/60">
                Docs
              </Link>
            </li>
            <li>
              <Link href="/examples" className="transition-colors duration-200 hover:text-black/60">
                Examples
              </Link>
            </li>
            <li>
              <Link href="/changelog" className="transition-colors duration-200 hover:text-black/60">
                Changelog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Community</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href="https://github.com/kernelsphere"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-black/60"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://discord.com/invite/kernel-sphere"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-black/60"
              >
                Discord
              </a>
            </li>
            <li>
              <a
                href="https://github.com/kernelsphere/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-black/60"
              >
                Issues
              </a>
            </li>
            <li>
              <a
                href="https://github.com/kernelsphere/roadmap"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-black/60"
              >
                Roadmap
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href="mailto:hello@kernelsphere.dev"
                className="transition-colors duration-200 hover:text-black/60"
              >
                Contact
              </a>
            </li>
            <li>
              <Link href="/privacy" className="transition-colors duration-200 hover:text-black/60">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors duration-200 hover:text-black/60">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-black/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4 text-xs text-black/70">
          <p>&copy; {year} Kernel Sphere. All rights reserved.</p>
          <p>lakshmiprasanna@kernelsphere.com</p>
        </div>
      </div>
    </footer>
  );
}
