import type { Metadata } from "next";
import { ArrowRight, Heart, Info, Landmark, ShieldCheck, Sprout, Wheat } from "lucide-react";
import Link from "next/link";
import { DonationWidget } from "@/components/donate/DonationWidget";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fundUsage } from "@/data/transparency";
import { faqsFor } from "@/data/faqs";
import { images } from "@/data/images";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Donate — Feed a Cow, Fund Medical Care",
  description:
    "₹500 feeds five cows for a day. Donate once or monthly to Gau Seva Goshala. See the impact of each amount, UPI details and our transparency commitments.",
  path: "/donate",
  image: images.fodder,
});

const donationFaqs = faqsFor(["Donations & Tax", "Transparency"]);

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Give another ordinary day of care."
        description="The most useful donation is not dramatic. It is fodder in the store on a Wednesday, pain relief for an old cow, dry bedding before the rain."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Donate" }]}
        aside={
          <>
            <p className="tag tag--saffron">
              <ShieldCheck aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem" }} />
              80G receipts · transparent use
            </p>
            <div className="page-hero__rule" />
            <p>
              ₹500 feeds five cows for a day · ₹3,200 covers a healthy adult cow for a month ·
              ₹4,500 supports a senior with extra needs.
            </p>
            <p style={{ fontSize: "0.72rem" }}>
              Demo payment UI only. No money is processed on this website.
            </p>
          </>
        }
      />

      <section className="section section--tight" aria-labelledby="donation-form-heading">
        <div className="container">
          <h2 id="donation-form-heading" className="sr-only">
            Make a donation
          </h2>
          <DonationWidget />
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="trust-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Your money, accounted for"
            title="A budget you can inspect."
            description="We publish how every rupee is allocated, including the parts that are tight. The chart below shows a representative annual programme allocation."
            id="trust-heading"
            action={{ label: "Open transparency page", href: "/transparency" }}
          />
          <div className="content-grid">
            <div className="surface-panel">
              <div className="fund-chart-layout">
                <div>
                  <p className="eyebrow">Programme allocation</p>
                  <h3 style={{ fontSize: "1.5rem", marginBlockEnd: "0.8rem" }}>Where a typical ₹100 goes</h3>
                  <ul className="chart-legend">
                    {fundUsage.map((slice) => (
                      <li key={slice.name}>
                        <span className="chart-legend__swatch" style={{ background: slice.color }} aria-hidden="true" />
                        <span className="chart-legend__name">{slice.name}</span>
                        <strong>{slice.value}%</strong>
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ display: "grid", gap: "0.8rem" }}>
                  <div className="accountability-stat" style={{ padding: "1.1rem" }}>
                    <strong>94%</strong>
                    <span>of total spending reaches animal programmes</span>
                  </div>
                  <div className="accountability-stat" style={{ padding: "1.1rem" }}>
                    <strong>₹6.8L</strong>
                    <span>annual fodder shortfall we are working to close (placeholder)</span>
                  </div>
                </div>
              </div>
            </div>

            <aside className="sticky-aside">
              <div className="sidebar-card">
                <h3>Three ways to give</h3>
                <ul>
                  <li><Wheat aria-hidden="true" /> Feed the herd — fodder and water</li>
                  <li><Heart aria-hidden="true" /> Sponsor a cow — monthly care</li>
                  <li><Landmark aria-hidden="true" /> Give offline — bank or UPI</li>
                </ul>
                <Link href="/adopt" className="text-link" style={{ marginBlockStart: "0.8rem" }}>
                  Compare sponsorship plans <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <div className="sidebar-card">
                <h3>Need an 80G receipt?</h3>
                <p>
                  Eligible Indian donors receive an 80G receipt by email once a working payment
                  gateway and receipt system are connected. The registration number shown on this
                  demo site is a placeholder.
                </p>
                <Link href="/contact" className="text-link" style={{ marginBlockStart: "0.7rem" }}>
                  Ask a donation question <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <div className="note">
                <Info aria-hidden="true" />
                <p>
                  Avoid donation requests that pressure you. We do not call repeatedly, sell your
                  details or promise outcomes we cannot verify. If anything on this site feels
                  unclear, ask us.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="in-kind-heading">
        <div className="container">
          <div className="split">
            <div>
              <p className="eyebrow">Beyond money</p>
              <h2 id="in-kind-heading">In-kind support that genuinely helps.</h2>
              <p className="lede" style={{ marginBlock: "1rem 1.5rem" }}>
                We are careful about in-kind donations because storing and sorting things also
                costs time. These are the items we use consistently.
              </p>
              <ul className="detail-list">
                <li><Sprout aria-hidden="true" /> Green fodder, dry fodder or quality hay (please call first)</li>
                <li><Sprout aria-hidden="true" /> Veterinary supplies coordinated with our consulting vet</li>
                <li><Sprout aria-hidden="true" /> Durable tarpaulin, ropes, buckets and brooms</li>
                <li><Sprout aria-hidden="true" /> Professional skills: accounting, translation, design, photography</li>
              </ul>
            </div>
            <div className="sidebar-card sidebar-card--accent">
              <h3>What we cannot accept</h3>
              <p>
                We cannot take random medicines, expired feed, plastic decorations or animals
                without a prior assessment. Please do not leave a cow tied at our gate — call us so
                we can plan a safe intake.
              </p>
              <Link href="/contact" className="btn btn--cream btn--sm" style={{ marginBlockStart: "0.8rem" }}>
                Talk to the care team
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="donate-faq-heading">
        <div className="container container--narrow">
          <SectionHeading
            eyebrow="Donation FAQs"
            title="Clear answers before you give."
            description="Tax, receipts, monthly giving and what happens if something goes wrong."
            id="donate-faq-heading"
            align="center"
          />
          <Accordion items={donationFaqs.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))} />
        </div>
      </section>
    </>
  );
}