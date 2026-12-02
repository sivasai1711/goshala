import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, HeartHandshake } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CTABanner } from "@/components/ui/CTABanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/images";
import { workAreas } from "@/data/work";
import { createPageMetadata, organizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Our Work — Rescue, Shelter, Veterinary Care",
  description:
    "A working cow shelter in Hyderabad: rescue operations, shelter infrastructure, veterinary care, fodder management, biogas and community education.",
  path: "/our-work",
  image: images.shelter,
});

const rescueSteps = [
  {
    title: "A call comes in",
    description: "A neighbour, farmer, taxi driver or municipal team reports a cow in distress. We record location, condition and access.",
  },
  {
    title: "Assessment & transport",
    description: "A caretaker and available vet assess the animal. If safe, she is moved with padded flooring and calm handling.",
  },
  {
    title: "Observation & treatment",
    description: "The first 21 days are about stabilisation: hydration, wound care, pain relief and learning whether she will settle.",
  },
  {
    title: "Joining the herd",
    description: "Introductions are slow and supervised. A new cow joins the routine on her own pace — sometimes weeks, sometimes months.",
  },
];

export default function OurWorkPage() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <PageHero
        eyebrow="Our work"
        title="Rescue is the beginning. Care is the rest of the story."
        description="Six connected programmes keep 124 cows alive, comfortable and well. None of them work alone — fodder, medicine, infrastructure and people are one system."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our work" }]}
        aside={
          <>
            <p className="tag tag--saffron">A working shelter</p>
            <div className="page-hero__rule" />
            <p>
              <strong style={{ color: "var(--green-900)" }}>1.2 tonnes</strong> of fodder are needed
              every single day. <strong style={{ color: "var(--green-900)" }}>2.4 acres</strong> of
              shelter keep the herd safe. <strong style={{ color: "var(--green-900)" }}>94%</strong>{" "}
              of funds go to animal programmes.
            </p>
            <Link href="/transparency" className="text-link">
              How we account for it
              <ArrowRight aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section className="section" aria-label="Programmes at the goshala">
        <div className="container">
          <div className="work-list">
            {workAreas.map((area, index) => (
              <Reveal key={area.slug}>
                <article className="work-row" id={area.slug}>
                  <div className="work-row__media">
                    <Image
                      src={area.image.src}
                      alt={area.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      priority={index === 0}
                      placeholder={area.image.blurDataURL ? "blur" : "empty"}
                      blurDataURL={area.image.blurDataURL}
                    />
                  </div>
                  <div>
                    <p className="work-row__number">0{index + 1} · {area.eyebrow}</p>
                    <h2>{area.title}</h2>
                    <p>{area.description}</p>
                    <div className="work-stat">
                      <strong>{area.stat}</strong>
                      <span>{area.statLabel}</span>
                    </div>
                    <ul className="detail-list">
                      {area.details.map((detail) => (
                        <li key={detail}>
                          <CheckCircle2 aria-hidden="true" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="rescue-process-heading">
        <div className="container">
          <SectionHeading
            eyebrow="A rescue, step by step"
            title="What actually happens after the phone call."
            description="The dramatic rescue is only the first night. Rehabilitation is a patient, unglamorous process designed around the animal's pace."
            id="rescue-process-heading"
          />
          <div className="steps-grid">
            {rescueSteps.map((step) => (
              <div className="step-card" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
          <div className="note" style={{ marginBlockStart: "1.5rem" }}>
            <HeartHandshake aria-hidden="true" />
            <p>
              We cannot take every animal, and we say so honestly. A rescue is accepted only when
              funds, space and care capacity allow. If we cannot help, we try to connect the caller
              with a partner shelter or a veterinarian.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="work-links-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Carry it forward"
            title="The work needs people, not just applause."
            description="Support a programme you care about, or come see the system in person."
            id="work-links-heading"
          />
          <div className="card-grid card-grid--3">
            <Link href="/donate" className="policy-card" style={{ display: "block" }}>
              <p className="eyebrow">Fund it</p>
              <h3>Give towards fodder &amp; medical care</h3>
              <p>One-time or monthly, with a clear breakdown of where money goes.</p>
              <span className="text-link" style={{ marginBlockStart: "0.8rem" }}>
                Donate now <ArrowRight aria-hidden="true" />
              </span>
            </Link>
            <Link href="/adopt" className="policy-card" style={{ display: "block" }}>
              <p className="eyebrow">Sponsor it</p>
              <h3>Adopt a cow for the long run</h3>
              <p>Monthly sponsorship covers everyday care and gives you a real relationship.</p>
              <span className="text-link" style={{ marginBlockStart: "0.8rem" }}>
                Adopt a cow <ArrowRight aria-hidden="true" />
              </span>
            </Link>
            <Link href="/visit" className="policy-card" style={{ display: "block" }}>
              <p className="eyebrow">See it</p>
              <h3>Visit the shelter</h3>
              <p>Walk the barns, meet the caretakers and ask the difficult questions.</p>
              <span className="text-link" style={{ marginBlockStart: "0.8rem" }}>
                Plan a visit <ArrowRight aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="Fund the work that doesn't fit in a photograph."
        description="Bedding changes, hoof trims, medicines, biogas repairs — the quiet recurring costs that let a cow grow old comfortably."
        image={images.cowBlueSky}
        secondaryLabel="Volunteer instead"
        secondaryHref="/volunteer"
      />
    </>
  );
}