import type { Metadata } from "next";
import { ArrowRight, HeartHandshake } from "lucide-react";
import Link from "next/link";
import { CowExplorer } from "@/components/cows/CowExplorer";
import { CTABanner } from "@/components/ui/CTABanner";
import { PageHero } from "@/components/ui/PageHero";
import { cows } from "@/data/cows";
import { images } from "@/data/images";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Meet Our Cows — Adopt or Sponsor",
  description:
    "Meet the rescued Gir, Sahiwal, Tharparkar, Kankrej and Red Sindhi cows at Gau Seva Goshala. Filter by age, breed and health, and sponsor a cow's care.",
  path: "/cows",
  image: images.cowForest,
});

export default function CowsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our cows"
        title="Names, histories and a place to grow old."
        description="Every cow here has a reason she arrived. Browse the herd by age, breed and health status — or simply find the face that asks you to stay."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our cows" }]}
        aside={
          <>
            <p className="tag">{cows.length} cows in this directory</p>
            <div className="page-hero__rule" />
            <p>
              Sponsorship does not move the cow. It keeps her exactly where she belongs: with her
              herd, under veterinary care, at {siteConfig.name}.
            </p>
            <Link href="/adopt" className="text-link">
              How adoption works
              <ArrowRight aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section className="page-section" aria-label="Browse the herd">
        <div className="container">
          <CowExplorer cows={cows} />
          <div className="note" style={{ marginBlockStart: "1.5rem" }}>
            <HeartHandshake aria-hidden="true" />
            <p>
              The monthly care cost shown is an average, not a price. It covers fodder, water,
              bedding, routine veterinary care and the caretaker time behind it. Cows marked
              “Sponsored” can still receive additional support, and all sponsorship is subject to
              a conversation with our care team.
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        title="Could one of these cows be yours?"
        description="Adoption is a monthly commitment to a real animal with a real history. We will help you choose the right match — including a senior who needs a little more patience."
        image={images.calves}
        secondaryLabel="Read adoption FAQs"
        secondaryHref="/faq#adoption"
      />
    </>
  );
}