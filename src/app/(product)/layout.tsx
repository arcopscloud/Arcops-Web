import MegaMenuNavbar from "@/components/ui/mega-menu-navbar";
import { LaunchBanner } from "@/components/launch-banner";
import { Footer } from "@/components/footer";

export default function LandingPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-[#F4F2F8] selection:bg-[#7950EE]/35 selection:text-[#F4F2F8]">
      <MegaMenuNavbar />
      <LaunchBanner />
      <main className="flex-1 min-h-0">{children}</main>
      <Footer />
    </div>
  );
}

