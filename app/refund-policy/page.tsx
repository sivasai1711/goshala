import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { PageHero } from "@/components/ui/PageHero";
import { legalUpdated, refundSections } from "@/data/legal";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Refund Policy",
  description:
    "Refund and cancellation principles for donations, monthly giving, adoption sponsorship and product enquiries, with a clear note that this demo processes no payments.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Refund policy"
        description="How a live version of the goshala would handle duplicate payments, cancelled monthly gifts, sponsorship changes and product concerns."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Refund policy" }]}
        aside={
          <>
            <p className="tag tag--outline">Last updated {legalUpdated}</p>
            <div className="page-hero__rule" />
            <p>
              No payment is accepted on this website. These are proposed policies for a future
              production deployment.
            </p>
          </>
        }
      />
      <LegalDocument updated={legalUpdated} sections={refundSections} current="refund" />
    </>
  );
}