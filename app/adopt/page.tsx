import type { Metadata } from "next";
import { ArrowRight, BellRing, CalendarHeart, Check, HeartHandshake, Mail, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AdoptionForm } from "@/components/forms/AdoptionForm";
import { Accordion } from "@/components/ui/Accordion";
import { CTABanner } from "@/components/ui/CTABanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sponsorshipPlans } from "@/data/donation";
import { faqsFor } from "@/data/faqs";
import { images } from "@/data/images";
import { createPageMetadata } from "@/lib/seo";
import { formatINR } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Adopt or Sponsor a Cow",
  description:
    "Sponsor a rescued cow from ₹1,000 a month. Your cow stays safely at the goshala with her herd; you receive updates, visits and an 80G receipt.",
  path: "/adopt",
  image: images.cowBlueSky,
});

const steps = [
  {
    title: "Choose your cow",
    description: "Browse the herd and pick a cow who speaks to you, or ask us to match you with the animal who needs support most.",
  },
  {
    title: "Have a short conversation",
    description: "Our adoption coordinator calls to confirm the plan, answer questions and understand any visit or accessibility needs.",
  },
  {
    title: "Set up your monthly gift",
    description: "Choose monthly or annual, receive an 80G receipt, and get your first barn note within a week.",
  },
  {
    title: "Stay in touch",
    description: "Receive a monthly photograph and note, and come meet your cow during public visiting hours.",
  },
];

const benefits = [
  {
    icon: Mail,
    title: "A real barn note",
    description: "Written by the person who brushed your cow that week, not a generic newsletter.",
  },
  {
    icon: CalendarHeart,
    title: "Visits that count",
    description: "Two guided visits a year, plus open-day invitations to see the whole herd.",
  },
  {
    icon: ShieldCheck,
    title: "A receipt, promptly",
    description: "80G documentation for eligible Indian donors; annual summaries for regular sponsors.",
  },
  {
    icon: Sparkles,
    title: "Named, not branded",
    description: "No logos on the cow. Your support goes to her care, not to advertising.",
  },
];

const adoptionFaqs = faqsFor(["Adoption", "Donations & Tax"]);

interface AdoptPageProps {
  searchParams: Promise<{ cow?: string | string[] }>;
}

export default async function AdoptPage({ searchParams }: AdoptPageProps) {
  const params = await searchParams;
  const initialCow = Array.isArray(params.cow) ? params.cow[0] : params.cow;

  return (
    <>
      <PageHero
        eyebrow="Adopt a cow"
        title="A relationship, not a purchase."
        description="Adopting a cow at Gau Seva means covering her care while she stays with her herd. You become her named guardian; she keeps her home, her routine and her dignity."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Adopt a cow" }]}
        actions={
          <>
            <Link href="#adopt-form" className="btn btn--primary btn--lg">
              <HeartHandshake aria-hidden="true" />
              Start sponsorship
            </Link>
            <Link href="/cows" className="btn btn--secondary btn--lg">
              Meet the cows
              <ArrowRight aria-hidden="true" />
            </Link>
          </>
        }
        aside={
          <>
            <p className="tag tag--saffron">From {formatINR(1000)}/month</p>
            <div className="page-hero__rule" />
            <p>
              A named-cow sponsorship starts at {formatINR(3000)} per month. Special-needs seniors
              from {formatINR(4500)}. Every plan is a real monthly cost, not a symbolic number.
            </p>
            <p style={{ fontSize: "0.72rem" }}>
              The cow always remains at the goshala. This is not a private pet adoption.
            </p>
          </>
        }
      />

      <section className="section section--tight" aria-labelledby="how-adoption-works">
        <div className="container">
          <SectionHeading
            eyebrow="How it works"
            title="Four honest steps."
            description="No instant checkout, no surprise terms. Adoption begins with a conversation because the animal's needs come first."
            id="how-adoption-works"
          />
          <div className="steps-grid">
            {steps.map((step) => (
              <div className="step-card" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="plans-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Sponsorship plans"
            title="Choose the scale of your care."
            description="All plans are monthly. Annual payment is available on request and gives the shelter a steadier budget."
            id="plans-heading"
          />
          <div className="plans-grid">
            {sponsorshipPlans.map((plan) => (
              <div className={`plan-card${plan.popular ? " is-popular" : ""}`} key={plan.slug}>
                {plan.popular ? <span className="plan-card__tag">Most chosen</span> : null}
                <p className="eyebrow" style={{ marginBlockEnd: 0 }}>{plan.slug === "friend-of-the-herd" ? "Shared care" : plan.slug === "guardian-angel" ? "Special needs" : "Named cow"}</p>
                <h3>{plan.name}</h3>
                <p className="plan-card__price">
                  {formatINR(plan.price)}
                  <span>/{plan.period}</span>
                </p>
                <p>{plan.description}</p>
                <ul>
                  {plan.benefits.map((benefit) => (
                    <li key={benefit}>
                      <Check aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Link href="#adopt-form" className={`btn ${plan.popular ? "btn--primary" : "btn--secondary"} btn--block`}>
                  Choose {plan.name}
                </Link>
              </div>
            ))}
          </div>
          <p className="form__note" style={{ marginBlockStart: "1rem" }}>
            These are demonstration prices. A production site must include GST treatment,
            refund/cancellation terms and the actual payment-gateway disclosure.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="adoption-benefits-heading">
        <div className="container split">
          <div>
            <p className="eyebrow">What you receive</p>
            <h2 id="adoption-benefits-heading">Proof of a life, not a marketing kit.</h2>
            <p className="lede" style={{ marginBlock: "1rem 1.5rem" }}>
              Sponsors are not buying visibility. They are joining a long, specific relationship
              with one animal and the people who look after her.
            </p>
            <div className="benefit-grid">
              {benefits.map(({ icon: Icon, title, description }) => (
                <div className="benefit" key={title}>
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="media-frame">
            <Image
              src={images.care.src}
              alt={images.care.alt}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              placeholder={images.care.blurDataURL ? "blur" : "empty"}
              blurDataURL={images.care.blurDataURL}
            />
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="adopt-form-heading" id="adopt-form">
        <div className="container form-layout">
          <div className="form-panel">
            <div className="form-panel__header">
              <p className="eyebrow">Adoption enquiry</p>
              <h2 id="adopt-form-heading">Tell us who you would like to care for.</h2>
              <p>
                This is an enquiry, not a payment. Our coordinator will respond within two working
                days with next steps.
              </p>
            </div>
            <AdoptionForm initialCow={initialCow} />
          </div>

          <aside className="sticky-aside">
            <div className="sidebar-card">
              <h3>What adoption is</h3>
              <ul>
                <li><Check aria-hidden="true" /> A monthly or annual contribution</li>
                <li><Check aria-hidden="true" /> A named relationship with one cow</li>
                <li><Check aria-hidden="true" /> Transparent, itemised care</li>
                <li><Check aria-hidden="true" /> Visits, updates and a receipt</li>
              </ul>
            </div>
            <div className="sidebar-card sidebar-card--accent">
              <h3>What it is not</h3>
              <p>
                It is not taking a cow home, acquiring milk, or buying naming rights to a building.
                The animal remains under the care and clinical judgement of the goshala team.
              </p>
            </div>
            <div className="sidebar-card">
              <h3>Need help choosing?</h3>
              <p>
                Call <a href="tel:+919876543210" className="link-inline">+91 98765 43210</a> or email{" "}
                <a href="mailto:hello@gausevagoshala.org" className="link-inline">hello@gausevagoshala.org</a>. We can
                match you with a senior or a cow whose sponsorship has lapsed.
              </p>
              <Link href="/cows" className="text-link" style={{ marginBlockStart: "0.8rem" }}>
                Browse the herd <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="note">
              <BellRing aria-hidden="true" />
              <p>
                Already sponsored a cow? Contact us to add a second cow, change your plan, or
                pause your giving without any awkward retention call.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="adopt-faq-heading">
        <div className="container container--narrow">
          <SectionHeading
            eyebrow="Questions"
            title="The things people ask before adopting."
            description="If something is missing, call us. We would rather answer an awkward question now."
            id="adopt-faq-heading"
            align="center"
          />
          <Accordion items={adoptionFaqs.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))} />
          <div className="text-center" style={{ marginBlockStart: "1.5rem" }}>
            <Link href="/faq" className="text-link">
              Read all FAQs <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="One cow. One monthly promise."
        description="Sponsorship is the steadiest way to keep fodder in the store and medicine in the cabinet. Start with a conversation, not a transaction."
        image={images.cowSunset}
        primaryLabel="Talk to us"
        primaryHref="/contact"
        secondaryLabel="See all cows"
        secondaryHref="/cows"
      />
    </>
  );
}