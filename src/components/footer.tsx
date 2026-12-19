import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#1C1C1C] bg-[#000000] text-[#A3A3A3] font-sans">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <img
              src="/favicon.ico"
              alt="ArcOps Cloud"
              className="size-5 object-contain shrink-0"
            />
            <span className="text-sm font-medium tracking-tight text-[#F5F5F5] group-hover:text-white transition-colors">
              ArcOps Cloud
            </span>
          </Link>
          <span aria-hidden="true" className="text-[#404040]">
            ·
          </span>
          <span className="text-[#737373]">
            &copy; {new Date().getFullYear()} ArcOps Cloud
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs"
        >
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[#737373] hover:text-[#F5F5F5] transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="mailto:support@arcopscloud.in"
            className="text-[#737373] hover:text-[#F5F5F5] transition-colors"
          >
            support@arcopscloud.in
          </a>
        </nav>
      </div>
    </footer>
  );
}
