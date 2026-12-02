import type { Metadata } from "next";
import { ArrowRight, HandHeart, Info, Leaf, MessageCircle, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProductsExplorer } from "@/components/products/ProductsExplorer";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/images";
import { faqsByCategory } from "@/data/faqs";
import { createPageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Panchagavya Products — Ghee, Dhoop, Diyas",
  description:
    "Small-batch ghee, cow dung dhoop, hand-pressed diyas, soap, vibhuti and organic manure made at Gau Seva Goshala. Enquire on WhatsApp; no online checkout.",
  path: "/products",
  image: images.ghee,
});

const productFaqs = faqsByCategory("Products");

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Panchagavya products"
        title="Made slowly, in small batches, on site."
        description="Ghee, dhoop, diyas, soap and compost made by the goshala team and women from nearby villages. The surplus supports the herd; nothing here is mass-produced."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Panchagavya products" }]}
        aside={
          <>
            <p className="tag tag--saffron">No cart · WhatsApp enquiry</p>
            <div className="page-hero__rule" />
            <p>
              This is a demonstration catalogue. Prices are indicative; availability must be
              confirmed with the team before any payment is made.
            </p>
            <a
              className="btn btn--primary btn--sm"
              href={whatsappHref("Namaste! I would like to enquire about the goshala's panchagavya products.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </>
        }
      />

      <section className="section section--tight" aria-label="Product catalogue">
        <div className="container">
          <ProductsExplorer />
          <div className="note" style={{ marginBlockStart: "1.5rem" }}>
            <Info aria-hidden="true" />
            <p>
              All product enquiries go to a human on WhatsApp. We do not run an online shop and do
              not collect payment details on this site. Product descriptions are illustrative and
              do not make medical claims.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="products-story-heading">
        <div className="container split">
          <div className="media-frame media-frame--wide">
            <Image
              src={images.garden.src}
              alt={images.garden.alt}
              fill
              sizes="(max-width: 768px) 100vw, 48vw"
              placeholder={images.garden.blurDataURL ? "blur" : "empty"}
              blurDataURL={images.garden.blurDataURL}
            />
          </div>
          <div>
            <p className="eyebrow">The circular idea</p>
            <h2 id="products-story-heading">What the herd gives back.</h2>
            <p className="lede" style={{ marginBlock: "1rem 1.5rem" }}>
              Milk becomes ghee and soap. Dung becomes diyas, compost and biogas. The point is not
              to turn a rescued cow into a factory; it is to close a loop so that care can pay part
              of its own way.
            </p>
            <div className="card-grid card-grid--2">
              <div className="benefit">
                <HandHeart aria-hidden="true" />
                <h3>Women&apos;s livelihoods</h3>
                <p>Dhoop, diyas and soap provide paid craft work for a small village collective.</p>
              </div>
              <div className="benefit">
                <Leaf aria-hidden="true" />
                <h3>Soil, not waste</h3>
                <p>Surplus bedding is composted for ninety days, tested and returned to the fields.</p>
              </div>
              <div className="benefit">
                <Sparkles aria-hidden="true" />
                <h3>Small batches</h3>
                <p>No industrial shortcuts. Every jar, stick and bar is traceable to a batch.</p>
              </div>
              <div className="benefit">
                <Info aria-hidden="true" />
                <h3>No miracle claims</h3>
                <p>We describe what a product is. We do not market it as a cure or a substitute for care.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="product-faq-heading">
        <div className="container container--narrow">
          <SectionHeading
            eyebrow="Product questions"
            title="Availability, certificates and payment."
            description="The practical things to know before you enquire."
            id="product-faq-heading"
            align="center"
          />
          <Accordion items={productFaqs.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))} />
          <div className="surface-panel" style={{ marginBlockStart: "2rem" }}>
            <p className="eyebrow">Visiting the workshop</p>
            <h2 style={{ fontSize: "1.8rem", marginBlockEnd: "0.6rem" }}>See how it is made.</h2>
            <p className="lede" style={{ fontSize: "0.88rem", marginBlockEnd: "1rem" }}>
              The ghee room and dhoop workshop are included in the longer Saturday visit. Please
              avoid strong perfume or open footwear near the food-preparation area.
            </p>
            <Link href="/visit" className="btn btn--secondary btn--sm">
              Plan your visit <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}