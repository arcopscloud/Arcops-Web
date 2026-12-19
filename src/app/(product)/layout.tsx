import MegaMenuNavbar from "@/components/ui/mega-menu-navbar";
import { LaunchBanner } from "@/components/launch-banner";
import { Footer } from "@/components/footer";

export default function LandingPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F5F5F5] selection:bg-[#7950EE]/30 selection:text-white">
      <MegaMenuNavbar />
      <LaunchBanner />
      <main className="flex-1 min-h-0">{children}</main>
      <Footer />
    </div>
  );
}

