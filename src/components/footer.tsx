import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-olive-950 text-zinc-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div className="space-y-1">
          <div className="font-semibold text-zinc-200">Arcops Cloud</div>
          <div className="text-zinc-500">
            &copy; {new Date().getFullYear()} Arcops Cloud (Billed by Paperplane) &bull;{" "}
            <a
              href="mailto:support@arcopscloud.in"
              className="hover:text-zinc-200 transition-colors font-mono"
            >
              support@arcopscloud.in
            </a>
          </div>
        </div>

        <nav
          aria-label="Legal and support"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          <Link href="/about" className="hover:text-zinc-200 transition-colors">
            About
          </Link>
          <Link href="/pricing" className="hover:text-zinc-200 transition-colors">
            Pricing
          </Link>
          <Link href="/privacy" className="hover:text-zinc-200 transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-zinc-200 transition-colors">
            Terms &amp; Conditions
          </Link>
          <Link href="/contact" className="hover:text-zinc-200 transition-colors">
            Contact Us
          </Link>
        </nav>
      </div>
    </footer>
  );
}

