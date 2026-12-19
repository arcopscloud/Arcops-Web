import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | ArcOps Cloud",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 space-y-6">
        <header className="space-y-2 border-b border-[#262626] pb-6">
          <div className="text-xs font-medium text-[#737373]">
            ArcOps Cloud legal
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#F5F5F5]">Privacy Policy</h1>
          <p className="text-xs font-mono text-[#A3A3A3]">
            Updated December 11, 2026 &middot; arcopscloud.in
          </p>
        </header>

        <section className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-6 space-y-4 text-sm text-[#A3A3A3] leading-relaxed">
          <p>
            <strong className="text-[#F5F5F5]">Data Collected:</strong> ArcOps Cloud collects your account email, name, authentication metadata, and billing references (processed via Razorpay/PayPal). We do not store card details.
          </p>
          <p>
            <strong className="text-[#F5F5F5]">Usage:</strong> Data is used only to provision your workspace, enforce quotas, send transactional emails and Paperplane OTPs, and provide support. We do not sell or share your data with third parties.
          </p>
          <p>
            <strong className="text-[#F5F5F5]">Security &amp; Deletion:</strong> Tenant data is isolated and encrypted in transit. Email{" "}
            <a href="mailto:support@arcopscloud.in" className="text-[#F5F5F5] underline underline-offset-4 decoration-[#404040] hover:decoration-[#F5F5F5] font-mono">
              support@arcopscloud.in
            </a>{" "}
            to request data export or account deletion.
          </p>
        </section>
      </main>
    </div>
  );
}
