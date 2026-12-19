import type { Metadata } from "next";
import { Building2, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | ArcOps Cloud",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#F5F5F5] font-sans antialiased">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 space-y-6">
        <header className="space-y-2 border-b border-[#262626] pb-6">
          <div className="text-xs font-medium text-[#737373]">
            ArcOps Cloud support
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#F5F5F5]">Contact Us</h1>
          <p className="text-sm text-[#A3A3A3]">
            Support, billing, and account inquiries for ArcOps Cloud (billed by Paperplane).
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#F5F5F5] text-sm font-medium">
              <Mail className="size-4 text-[#A3A3A3]" />
              <span>Email</span>
            </div>
            <a
              href="mailto:support@arcopscloud.in"
              className="block text-sm font-mono text-[#F5F5F5] underline underline-offset-4 decoration-[#404040] hover:decoration-[#F5F5F5]"
            >
              support@arcopscloud.in
            </a>
          </div>

          <div className="rounded-xl border border-[#262626] bg-[#0A0A0A] p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#F5F5F5] text-sm font-medium">
              <MapPin className="size-4 text-[#A3A3A3]" />
              <span>Location</span>
            </div>
            <p className="text-sm font-mono text-[#D4D4D4]">Kota, Rajasthan, India</p>
          </div>

          <div className="sm:col-span-2 rounded-xl border border-[#262626] bg-[#0A0A0A] p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#F5F5F5] text-sm font-medium">
              <Building2 className="size-4 text-[#A3A3A3]" />
              <span>Billing Entity</span>
            </div>
            <p className="text-sm font-mono text-[#D4D4D4]">
              Paperplane &middot; Operated by Prasoon Sharma
            </p>
            <p className="text-xs text-[#A3A3A3]">
              Official merchant and billing entity for ArcOps Cloud subscriptions and Paperplane OTP plans.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
