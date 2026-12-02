import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { PageHero } from "@/components/ui/PageHero";
import { legalUpdated, termsSections } from "@/data/legal";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Use",
  description:
    "Terms for using the Gau Seva Goshala demonstration website, including donations, adoption, visits, product enquiries and intellectual property.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        description="The ground rules for this website, from the fact that no payments are processed to the limits of a sponsorship and the responsibilities of a visitor."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of use" }]}
        aside={
          <>
            <p className="tag tag--outline">Last updated {legalUpdated}</p>
            <div className="page-hero__rule" />
            <p>
              This is a demonstration site. It cannot process donations, complete an adoption or
              confirm a visit.
            </p>
          </>
        }
      />
      <LegalDocument updated={legalUpdated} sections={termsSections} current="terms" />
    </>
  );
}