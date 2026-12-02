import type { Metadata } from "next";
import { ArrowRight, HelpCircle } from "lucide-react";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/ui/PageHero";
import { faqCategories, faqsByCategory } from "@/data/faqs";
import { images } from "@/data/images";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about cow adoption, donations and 80G receipts, volunteering, visiting, panchagavya products and how Gau Seva Goshala uses its funds.",
  path: "/faq",
  image: images.cowPortrait,
});

function categoryId(category: string): string {
  return category.toLowerCase().replace(/&/g, "").replace(/\s+/g, "-");
}

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="Ask us the difficult thing."
        description="Adoption, money, visits, safety, what happens to the cows. These are the questions we have actually been asked, answered without marketing gloss."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
        aside={
          <>
            <p className="tag">
              <HelpCircle aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem" }} />
              24 answers · 7 topics
            </p>
            <div className="page-hero__rule" />
            <p>
              Cannot find your question? Call{" "}
              <a href={`tel:${siteConfig.contact.phoneHref}`} className="link-inline">
                {siteConfig.contact.phoneDisplay}
              </a>{" "}
              or write to us. We answer honestly, even when the answer is no.
            </p>
          </>
        }
      />

      <section className="page-section" aria-label="Frequently asked questions">
        <div className="container faq-layout">
          <nav className="faq-nav" aria-label="FAQ topics">
            {faqCategories.map((category) => (
              <a key={category} href={`#${categoryId(category)}`}>
                {category}
              </a>
            ))}
            <Link href="/contact" className="link-inline" style={{ marginBlockStart: "0.5rem", fontSize: "0.78rem" }}>
              Ask your own question
            </Link>
          </nav>

          <div>
            {faqCategories.map((category) => {
              const items = faqsByCategory(category);
              return (
                <section className="faq-group" id={categoryId(category)} key={category} aria-labelledby={`${categoryId(category)}-heading`}>
                  <p className="eyebrow">Topic</p>
                  <h2 id={`${categoryId(category)}-heading`}>{category}</h2>
                  <Accordion
                    items={items.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))}
                  />
                </section>
              );
            })}

            <div className="surface-panel" style={{ marginBlockStart: "1rem" }}>
              <p className="eyebrow">Still unanswered?</p>
              <h2 style={{ fontSize: "1.8rem", marginBlockEnd: "0.5rem" }}>Write to a real person.</h2>
              <p className="lede" style={{ fontSize: "0.87rem", marginBlockEnd: "1rem" }}>
                Our team answers between barn rounds, usually within two working days. For urgent
                animal rescue, please call rather than email.
              </p>
              <div className="hero__actions" style={{ marginBlockStart: 0 }}>
                <Link href="/contact" className="btn btn--primary">
                  Contact us <ArrowRight aria-hidden="true" />
                </Link>
                <a href={`tel:${siteConfig.contact.phoneHref}`} className="btn btn--secondary">
                  Call the goshala
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}