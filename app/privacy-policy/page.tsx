import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { PageHero } from "@/components/ui/PageHero";
import { legalUpdated, privacySections } from "@/data/legal";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How Gau Seva Goshala would collect, use, retain and protect personal information, with a clear note that this demonstration site stores no form data.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description="A plain-language account of what a live version of this site would collect, why, how long it would be kept and how you could exercise your choices."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]}
        aside={
          <>
            <p className="tag tag--outline">Last updated {legalUpdated}</p>
            <div className="page-hero__rule" />
            <p>
              Short version: this demo stores nothing. A production site should collect only what
              is necessary and explain every use.
            </p>
          </>
        }
      />
      <LegalDocument updated={legalUpdated} sections={privacySections} current="privacy" />
    </>
  );
}