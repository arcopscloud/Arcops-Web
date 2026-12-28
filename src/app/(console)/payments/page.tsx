"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProtectedRoute } from "@/components/protected-route";
import { PaymentProviderBento } from "@/components/payment-provider-bento";

export default function PaymentsPage() {
  return (
    <ProtectedRoute>
      <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
        <div className="pb-5 border-b border-[#222222]">
          <div className="flex items-center gap-2 text-xs text-[#737373] mb-1.5">
            <Link
              href="/dashboard"
              className="hover:text-[#F5F5F5] transition-colors inline-flex items-center gap-1"
            >
              <ArrowLeft className="size-3" /> Dashboard
            </Link>
            <span>/</span>
            <span className="text-[#A3A3A3]">Payments</span>
          </div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-[#F5F5F5]">
            Payments
          </h1>
          <p className="text-xs text-[#A3A3A3] mt-1">
            Connect your own Razorpay or Stripe test and live API keys. 0% platform commission.
          </p>
        </div>

        <PaymentProviderBento />
      </div>
    </ProtectedRoute>
  );
}

