import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions — Arcops Cloud",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-olive-950 text-zinc-100 font-sans antialiased">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 space-y-6">
        <header className="space-y-2 border-b border-zinc-800/80 pb-6">
          <h1 className="text-3xl font-bold tracking-tight">Terms &amp; Conditions</h1>
          <p className="text-xs font-mono text-zinc-400">Updated December 11, 2026 • arcopscloud.in</p>
        </header>

        <section className="space-y-4 text-sm text-zinc-400 leading-relaxed">
          <p>
            <strong className="text-zinc-200">Service:</strong> By using Arcops Cloud (DBMux, BuckStream, Frontedge, ArcAuth), you agree to follow applicable laws and not use the platform for abuse, spam, or unauthorized access.
          </p>
          <p>
            <strong className="text-zinc-200">Billing:</strong> Arcops Cloud is billed by Paperplane (Prasoon Sharma). Paid plans are billed per your selected tier and renew automatically unless cancelled prior to the next cycle.
          </p>
          <p>
            <strong className="text-zinc-200">Liability &amp; Contact:</strong> Services are provided as-is under the laws of India. For questions, email{" "}
            <a href="mailto:support@arcopscloud.in" className="text-[#a98ef7] hover:underline">
              support@arcopscloud.in
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
