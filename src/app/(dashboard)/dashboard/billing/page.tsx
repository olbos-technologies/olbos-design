import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BillingPageContent } from "@/components/dashboard/billing-page-content";

import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "Billing" };

export default function BillingPage() {
  if (!brand.billing) notFound();

  return (
    <Suspense>
      <BillingPageContent />
    </Suspense>
  );
}
