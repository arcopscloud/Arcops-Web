import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Arcops Cloud",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-olive-950 text-zinc-100 font-sans antialiased">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 space-y-6">
        <header className="space-y-2 border-b border-zinc-800/80 pb-6">
          <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-xs font-mono text-zinc-400">Updated December 11, 2026 • arcopscloud.in</p>
        </header>

        <section className="space-y-4 text-sm text-zinc-400 leading-relaxed">
          <p>
            <strong className="text-zinc-200">Data Collected:</strong> We collect your account email, name, authentication metadata, and billing references (processed via Razorpay/PayPal). We do not store card details.
          </p>
          <p>
            <strong className="text-zinc-200">Usage:</strong> Data is used only to provision your workspace, enforce quotas, send transactional emails/OTPs, and provide support. We do not sell or share your data with third parties.
          </p>
          <p>
            <strong className="text-zinc-200">Security &amp; Deletion:</strong> Tenant data is isolated and encrypted in transit. Email{" "}
            <a href="mailto:support@arcopscloud.in" className="text-[#a98ef7] hover:underline">
              support@arcopscloud.in
            </a>{" "}
            to request data export or account deletion.
          </p>
        </section>
      </main>
    </div>
  );
}
