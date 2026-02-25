import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-black/10 bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="inline-flex items-center" aria-label="Kernel Sphere Home">
          <Image
            src="/logo/Logo1.svg"
            alt="Kernel Sphere"
            width={168}
            height={32}
            className="h-8 w-auto"
            priority
          />
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-black">
          <Link href="/docs" className="transition-colors duration-200 hover:text-black/60">
            Docs
          </Link>
          <a
            href="https://discord.com/invite/kernel-sphere"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-black/60"
          >
            Discord
          </a>
          <a
            href="https://github.com/kernelsphere"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-black/60"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}
