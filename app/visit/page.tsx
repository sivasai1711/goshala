import type { Metadata } from "next";
import { Accessibility, ArrowRight, Bus, Car, Check, Clock, Heart, MapPin, Phone, School, ShieldCheck, TrainFront } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { VisitForm } from "@/components/forms/VisitForm";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqsByCategory } from "@/data/faqs";
import { images } from "@/data/images";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Visit the Goshala — Timings & Directions",
  description:
    "Plan a visit to Gau Seva Goshala near Shamshabad, Hyderabad. Public timings, directions, visitor guidelines, accessibility and group visits.",
  path: "/visit",
  image: images.hero,
});

const visitorGuidelines = [
  "Arrive at least 30 minutes before the session ends; the animals follow a fixed routine.",
  "Children must stay supervised and should not run or shout inside the barns.",
  "Wear closed shoes and carry a reusable water bottle.",
  "Ask before feeding any cow — several are on restricted diets.",
  "Leave plastic bags, balloons, loud speakers and pets at the gate.",
  "Do not enter a cow's pen without a caretaker accompanying you.",
  "Photography is welcome without flash. Ask before photographing staff or other visitors.",
  "Wash your hands after touching animals and before eating.",
];

const visitFaqs = faqsByCategory("Visiting");

const reachOptions = [
  {
    icon: Car,
    title: "By car or cab",
    description: "About 45 minutes from Hyderabad's Rajiv Gandhi International Airport and 35 minutes from Shamshabad town. Parking is available at the visitor pavilion.",
  },
  {
    icon: Bus,
    title: "By bus",
    description: "Take a Shamshabad-bound TSRTC bus and get down at Moinalabad village. The goshala is a 900-metre walk along the tarred village road.",
  },
  {
    icon: TrainFront,
    title: "By train / metro",
    description: "The nearest MMTS station is Shamshabad Town. From there, take an auto to Moinalabad. Confirm the fare before starting.",
  },
];

export default function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit us"
        title="The gate is open twice a day."
        description="Visiting is free. Come with curiosity, follow the care team's guidance, and leave enough time to stand quietly with the herd."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visit" }]}
        aside={
          <>
            <p className="tag tag--saffron">
              <Clock aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem" }} />
              Open every day
            </p>
            <div className="page-hero__rule" />
            <p>
              <strong style={{ color: "var(--green-900)" }}>Mornings 7:00–11:00 am</strong>
              <br />
              <strong style={{ color: "var(--green-900)" }}>Evenings 4:00–6:30 pm</strong>
            </p>
            <a href={`tel:${siteConfig.contact.phoneHref}`} className="text-link">
              Call before you travel
              <ArrowRight aria-hidden="true" />
            </a>
          </>
        }
      />

      <section className="section section--tight" aria-labelledby="visit-info-heading">
        <div className="container">
          <h2 id="visit-info-heading" className="sr-only">Visitor information</h2>
          <div className="content-grid">
            <div>
              <div className="map-card">
                <Image
                  src={images.map.src}
                  alt={images.map.alt}
                  width={1200}
                  height={760}
                  sizes="(max-width: 992px) 100vw, 65vw"
                  unoptimized
                />
                <div className="map-card__overlay">
                  <div>
                    <strong>{siteConfig.name}</strong>
                    Moinalabad Village, Shamshabad Mandal
                  </div>
                  <span className="tag tag--outline">Map placeholder</span>
                </div>
              </div>

              <div className="section split" style={{ paddingBlock: "2rem 0" }}>
                <div>
                  <p className="eyebrow">How to reach</p>
                  <h2 style={{ fontSize: "2rem" }}>The last mile is a village road.</h2>
                  <ul className="detail-list" style={{ marginBlockStart: "1rem" }}>
                    {reachOptions.map(({ icon: Icon, title, description }) => (
                      <li key={title} style={{ alignItems: "flex-start" }}>
                        <Icon aria-hidden="true" style={{ width: "1rem", height: "1rem", marginBlockStart: "0.2rem", flex: "none" }} />
                        <span>
                          <strong style={{ color: "var(--green-900)", display: "block", fontSize: "0.82rem" }}>{title}</strong>
                          {description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sidebar-card">
                  <h3>Address & contact</h3>
                  <p>
                    {siteConfig.contact.address.line1}
                    <br />
                    {siteConfig.contact.address.line2}
                    <br />
                    {siteConfig.contact.address.city}, {siteConfig.contact.address.state}{" "}
                    {siteConfig.contact.address.postalCode}
                  </p>
                  <p style={{ marginBlockStart: "0.7rem" }}>
                    <Phone aria-hidden="true" style={{ width: "0.85rem", height: "0.85rem", display: "inline", verticalAlign: "-2px" }} />{" "}
                    <a href={`tel:${siteConfig.contact.phoneHref}`} className="link-inline">
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <br />
                    <MapPin aria-hidden="true" style={{ width: "0.85rem", height: "0.85rem", display: "inline", verticalAlign: "-2px" }} />{" "}
                    Coordinates: {siteConfig.contact.coordinates.lat}, {siteConfig.contact.coordinates.lng}
                  </p>
                  <p className="form__note" style={{ marginBlockStart: "0.6rem" }}>
                    The map and coordinates are placeholders. Do not use them for navigation until
                    verified by the trust.
                  </p>
                </div>
              </div>
            </div>

            <aside className="sticky-aside">
              <div className="sidebar-card">
                <h3>Visitor timings</h3>
                <ul className="hours-list">
                  {siteConfig.contact.timings.map((timing) => (
                    <li key={`${timing.days}-${timing.hours}`}>
                      {timing.days} <span>{timing.hours}</span>
                    </li>
                  ))}
                </ul>
                <p className="form__note" style={{ marginBlockStart: "0.6rem" }}>
                  Last entry 30 minutes before closing. Festival timings may vary.
                </p>
              </div>
              <div className="sidebar-card">
                <h3>Group visits</h3>
                <ul>
                  <li><School aria-hidden="true" /> Schools & colleges: age-appropriate tour</li>
                  <li><Heart aria-hidden="true" /> Family groups: weekend mornings</li>
                  <li><ShieldCheck aria-hidden="true" /> CSR teams: half-day seva with induction</li>
                </ul>
                <p style={{ marginBlockStart: "0.6rem" }}>
                  Groups above 10 need at least one week&apos;s notice.
                </p>
              </div>
              <div className="sidebar-card sidebar-card--accent">
                <h3>Accessibility</h3>
                <p>
                  <Accessibility aria-hidden="true" style={{ width: "0.9rem", height: "0.9rem", display: "inline", verticalAlign: "-2px" }} />{" "}
                  The visitor path and main barn are step-free. Some older bays have narrow entries.
                  Tell us in advance and a caretaker can plan an accessible route and seating.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="guidelines-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Visitor guidelines"
            title="Eight rules that keep everyone safe."
            description="A sanctuary is a home first. These boundaries protect the animals, the caretakers and you."
            id="guidelines-heading"
          />
          <div className="policy-grid">
            {visitorGuidelines.map((guideline, index) => (
              <div className="highlight" key={guideline} style={{ background: "var(--white)" }}>
                <Check aria-hidden="true" />
                <span><strong style={{ color: "var(--green-900)" }}>{String(index + 1).padStart(2, "0")}.</strong> {guideline}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="plan-visit" aria-labelledby="plan-visit-heading">
        <div className="container form-layout">
          <div className="form-panel">
            <div className="form-panel__header">
              <p className="eyebrow">Plan a visit</p>
              <h2 id="plan-visit-heading">Tell us when you would like to come.</h2>
              <p>
                This is a request, not a confirmed booking. We will reply with available times and
                any special arrangements.
              </p>
            </div>
            <VisitForm />
          </div>

          <aside className="sticky-aside">
            <div className="sidebar-card">
              <h3>Before you set out</h3>
              <p>
                Call{" "}
                <a href={`tel:${siteConfig.contact.phoneHref}`} className="link-inline">
                  {siteConfig.contact.phoneDisplay}
                </a>{" "}
                if you are travelling from outside Hyderabad. The village road can be difficult in
                heavy rain, and festival days fill up quickly.
              </p>
            </div>
            <div className="note">
              <Heart aria-hidden="true" />
              <p>
                You are welcome to bring fodder or fresh vegetables for the cows, but please check
                with us first. Random food can upset digestion, and some cows are on restricted
                diets.
              </p>
            </div>
            <div className="sidebar-card sidebar-card--accent">
              <h3>No entry fee. No café.</h3>
              <p>
                There is no ticket counter or restaurant. Drinking water is available. If you would
                like to support the visit, donate for the herd rather than paying for access.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="visit-faq-heading">
        <div className="container container--narrow">
          <SectionHeading
            eyebrow="Visitor questions"
            title="What people ask before coming."
            description="Still unclear? Call the number above. A caretaker will answer when they come in from the barn."
            id="visit-faq-heading"
            align="center"
          />
          <Accordion items={visitFaqs.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))} />
          <div className="text-center" style={{ marginBlockStart: "1.5rem" }}>
            <Link href="/contact" className="btn btn--secondary">
              Contact the goshala
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}