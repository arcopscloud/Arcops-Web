import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us — Arcops Cloud",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-olive-950 text-zinc-100 font-sans antialiased">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 space-y-6">
        <header className="space-y-2 border-b border-zinc-800/80 pb-6">
          <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
          <p className="text-sm text-zinc-400">
            Support, billing, and account inquiries for Arcops Cloud (billed by Paperplane).
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-zinc-800 bg-[#0c0c10] p-5 space-y-2">
            <div className="flex items-center gap-2 text-zinc-100 text-sm font-semibold">
              <Mail className="size-4 text-[#a98ef7]" />
              <span>Email</span>
            </div>
            <a
              href="mailto:support@arcopscloud.in"
              className="block text-sm font-mono text-[#a98ef7] hover:underline"
            >
              support@arcopscloud.in
            </a>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#0c0c10] p-5 space-y-2">
            <div className="flex items-center gap-2 text-zinc-100 text-sm font-semibold">
              <MapPin className="size-4 text-[#a98ef7]" />
              <span>Location</span>
            </div>
            <p className="text-sm font-mono text-zinc-300">Kota, Rajasthan, India</p>
          </div>
        </section>
      </main>
    </div>
  );
}
