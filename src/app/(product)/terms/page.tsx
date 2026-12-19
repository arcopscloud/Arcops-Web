import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | ArcOps Cloud",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 space-y-6">
        <header className="space-y-2 border-b border-[#262626] pb-6">
          <div className="text-xs font-medium text-[#737373]">
            ArcOps Cloud legal
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#F5F5F5]">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs font-mono text-[#A3A3A3]">
            Updated December 11, 2026 &middot; arcopscloud.in
          </p>
        </header>

        <section className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-6 space-y-4 text-sm text-[#A3A3A3] leading-relaxed">
          <p>
            <strong className="text-[#F5F5F5]">Service:</strong> By using ArcOps Cloud (DBMux, BuckStream, Frontedge, ArcAuth, and Paperplane), you agree to follow applicable laws and not use the platform for abuse, spam, or unauthorized access.
          </p>
          <p>
            <strong className="text-[#F5F5F5]">Billing:</strong> ArcOps Cloud is billed by Paperplane (Prasoon Sharma). Paid plans are billed per your selected tier and renew automatically unless cancelled prior to the next cycle.
          </p>
          <p>
            <strong className="text-[#F5F5F5]">Liability &amp; Contact:</strong> Services are provided as-is under the laws of India. For questions, email{" "}
            <a href="mailto:support@arcopscloud.in" className="text-[#F5F5F5] underline underline-offset-4 decoration-[#404040] hover:decoration-[#F5F5F5] font-mono">
              support@arcopscloud.in
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
