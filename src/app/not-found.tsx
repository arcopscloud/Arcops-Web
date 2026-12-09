import React from "react";
import Link from "next/link";
import { Concert_One } from "next/font/google";
import MegaMenuNavbar from "@/components/ui/mega-menu-navbar";

const concertOne = Concert_One({
  weight: "400",
  subsets: ["latin"],
});

export default function NotFound() {
  return (
    <div className="min-h-screen lg:h-screen w-full flex flex-col overflow-x-hidden bg-[linear-gradient(to_right,#040404_0%,#040404_25%,#05020c_45%,#060114_65%,#060114_100%)] text-white selection:bg-[#5D2AB0] selection:text-white">
      {/* Top Navbar */}
      <MegaMenuNavbar className="bg-[#040404] dark:bg-[#040404] border-b border-white/5" />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Half: 404 Girl Illustration */}
        <div className="w-full lg:w-1/2 flex items-end justify-center lg:justify-end relative overflow-hidden shrink-0">
          <img
            src="/404_girl.svg"
            alt="404 Illustration"
            className="h-[76vh] max-h-[calc(100vh-4.5rem)] w-auto object-contain object-bottom pointer-events-none select-none"
          />
        </div>

        {/* Right Half: Concert One font & 404 message */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-10 xl:p-12 text-center shrink-0">
          <div className="flex flex-col items-center justify-center max-w-md w-full">
            {/* 404 Heading with Concert One */}
            <h1
              className={`${concertOne.className} text-[110px] sm:text-[140px] md:text-[160px] xl:text-[175px] text-[#5D2AB0] leading-none tracking-normal select-none`}
            >
              404
            </h1>

            {/* OOOps! & Page Not Found */}
            <div className="mt-3 sm:mt-5 space-y-0.5">
              <h2 className="text-2xl sm:text-3xl md:text-[40px] xl:text-[44px] font-normal text-[#5D2AB0] tracking-tight leading-tight">
                OOOps!
              </h2>
              <h3 className="text-2xl sm:text-3xl md:text-[40px] xl:text-[44px] font-extralight text-[#5D2AB0] tracking-tight leading-tight">
                Page Not Found
              </h3>
            </div>

            {/* Subtitle / Description */}
            <p className="mt-4 sm:mt-6 text-xs sm:text-sm md:text-base text-[#B0B0B0] leading-relaxed max-w-xs sm:max-w-sm">
              This page doesn&apos;t exist or was removed!
              <br />
              We suggest you back to home
            </p>

            {/* Back to Homepage Button */}
            <div className="mt-6 sm:mt-8">
              <Link
                href="/"
                className="inline-flex items-center justify-center px-8 py-2.5 sm:px-10 sm:py-3 rounded-[2px] bg-[#5D2AB0] hover:bg-[#6c33c9] text-[#040404] font-medium text-xs sm:text-sm tracking-wide transition-colors duration-150 shadow-md shadow-[#5D2AB0]/20"
              >
                Back to homepage
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
