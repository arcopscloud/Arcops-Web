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
    <footer className="relative bg-[#000000] text-[#9B93AD] font-sans">
      <div className="arc-divider" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <img
              src="/favicon.ico"
              alt="ArcOps Cloud"
              className="size-5 object-contain shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
            />
            <span className="text-sm font-medium tracking-tight text-[#F4F2F8] group-hover:text-white transition-colors duration-200">
              ArcOps Cloud
            </span>
          </Link>
          <span aria-hidden="true" className="text-[#3A3050]">
            ·
          </span>
          <span className="text-[#7A728B]">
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
              className="arc-link text-[#7A728B] hover:text-[#F4F2F8]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="mailto:support@arcopscloud.in"
            className="arc-link text-[#7A728B] hover:text-[#DCD0FC]"
          >
            support@arcopscloud.in
          </a>
        </nav>
      </div>
    </footer>
  );
}
