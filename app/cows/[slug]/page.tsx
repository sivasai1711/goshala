import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Heart, HeartHandshake, MapPin, ShieldCheck, Stethoscope } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CowCard } from "@/components/cards/CowCard";
import { CowGallery } from "@/components/cows/CowGallery";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cows, getCow, getRelatedCows } from "@/data/cows";
import { formatDate, formatINR } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

interface CowPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return cows.map((cow) => ({ slug: cow.slug }));
}

export async function generateMetadata({ params }: CowPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cow = getCow(slug);
  if (!cow) return { title: "Cow not found" };
  const image = cow.images[0];
  return createPageMetadata({
    title: `Meet ${cow.name} — ${cow.breed} Cow`,
    description: `${cow.story.slice(0, 145)}… Sponsor ${cow.name}'s care from ${formatINR(cow.monthlyCareCost)} per month.`,
    path: `/cows/${cow.slug}`,
    image,
  });
}

export default async function CowDetailPage({ params }: CowPageProps) {
  const { slug } = await params;
  const cow = getCow(slug);
  if (!cow) notFound();

  const related = getRelatedCows(slug);

  const animalJsonLd = {
    "@context": "https://schema.org",
    "@type": "AnimalShelter",
    name: `Sponsorship for ${cow.name}`,
    description: cow.story,
    image: cow.images.map((image) => image.src),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    parentOrganization: { "@type": "NGO", name: "Gau Seva Goshala" },
  };

  return (
    <>
      <JsonLd data={animalJsonLd} />
      <div className="container" style={{ paddingBlockStart: "1.5rem" }}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Our cows", href: "/cows" },
            { label: cow.name },
          ]}
        />
      </div>

      <section className="section section--tight" aria-labelledby="cow-name">
        <div className="container cow-detail-hero">
          <CowGallery images={cow.images} cowName={cow.name} />

          <div className="cow-summary">
            <div>
              <p className="eyebrow" style={{ marginBlockEnd: "0.35rem" }}>
                {cow.adoptionStatus === "Available" ? "Looking for a guardian" : cow.adoptionStatus}
              </p>
              <div className="cow-summary__head">
                <div>
                  <h1 className="cow-summary__name" id="cow-name">
                    {cow.name}
                  </h1>
                  <p className="cow-summary__sub">
                    {cow.breed} · {cow.gender} · {cow.ageLabel} · {cow.healthStatus}
                  </p>
                </div>
                <span className={cow.healthStatus === "Healthy" ? "tag" : "tag tag--brown"}>
                  {cow.healthStatus}
                </span>
              </div>
            </div>

            <p className="cow-summary__story">{cow.story}</p>

            <dl className="cow-facts">
              <div className="cow-fact">
                <dt>Breed</dt>
                <dd>{cow.breed}</dd>
              </div>
              <div className="cow-fact">
                <dt>Age</dt>
                <dd>{cow.ageLabel}</dd>
              </div>
              <div className="cow-fact">
                <dt>With us since</dt>
                <dd>{formatDate(cow.rescuedOn, { day: "numeric", month: "short", year: "numeric" })}</dd>
              </div>
              <div className="cow-fact">
                <dt>Personality</dt>
                <dd>{cow.personality}</dd>
              </div>
            </dl>

            <div className="sponsor-box">
              <p className="eyebrow" style={{ marginBlockEnd: 0 }}>Monthly care</p>
              <p className="sponsor-box__price">
                {formatINR(cow.monthlyCareCost)} <small>per month</small>
              </p>
              <p>
                Covers fodder, water, bedding, routine veterinary checks and caretaker time.
                Sponsorships are annual or monthly and can be paused with a call.
              </p>
              <div className="hero__actions" style={{ marginBlockStart: "0.25rem" }}>
                <Link href={`/adopt?cow=${cow.slug}`} className="btn btn--primary">
                  <HeartHandshake aria-hidden="true" />
                  Sponsor {cow.name}
                </Link>
                <Link href="/donate" className="btn btn--secondary">
                  <Heart aria-hidden="true" />
                  Donate once
                </Link>
              </div>
            </div>

            <div className="cluster" style={{ fontSize: "0.72rem", color: "var(--muted)" }}>
              <span className="icon-link">
                <MapPin aria-hidden="true" style={{ width: "0.9rem", height: "0.9rem" }} />
                Shamshabad, Hyderabad
              </span>
              <span className="icon-link">
                <CalendarDays aria-hidden="true" style={{ width: "0.9rem", height: "0.9rem" }} />
                Visits by appointment
              </span>
              <span className="icon-link">
                <ShieldCheck aria-hidden="true" style={{ width: "0.9rem", height: "0.9rem" }} />
                80G receipts
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-label={`${cow.name}'s care details`}>
        <div className="container">
          <div className="content-grid" style={{ alignItems: "start" }}>
            <div>
              <p className="eyebrow">Health &amp; daily care</p>
              <h2 style={{ marginBlock: "0.4rem 1rem" }}>What we are watching.</h2>
              <ul className="health-list">
                {cow.healthNotes.map((note) => (
                  <li key={note}>
                    <Stethoscope aria-hidden="true" />
                    {note}
                  </li>
                ))}
              </ul>
              <p className="form__note" style={{ marginBlockStart: "1rem" }}>
                Health records are illustrative and updated by the care team. In a production
                build, this view would pull from the shelter&apos;s animal management system.
              </p>
            </div>

            <aside className="sticky-aside" style={{ display: "grid", gap: "1rem" }}>
              <div className="sidebar-card">
                <h3>Your sponsorship includes</h3>
                <ul>
                  <li><CheckCircle2 aria-hidden="true" /> A named cow and monthly barn note</li>
                  <li><CheckCircle2 aria-hidden="true" /> Photographs by email or WhatsApp</li>
                  <li><CheckCircle2 aria-hidden="true" /> Two guided visits each year</li>
                  <li><CheckCircle2 aria-hidden="true" /> An 80G receipt on eligible donations</li>
                  <li><CheckCircle2 aria-hidden="true" /> The option to pause with a phone call</li>
                </ul>
                <Link href={`/adopt?cow=${cow.slug}`} className="btn btn--primary btn--block" style={{ marginBlockStart: "1rem" }}>
                  Adopt {cow.name}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <div className="sidebar-card sidebar-card--accent">
                <h3>A small, honest note</h3>
                <p>
                  Sponsorship is symbolic of a cost, not a purchase. {cow.name} stays with her
                  herd and our care team. If her needs change, the care plan changes; your
                  sponsorship stays with her.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="related-cows-heading">
        <div className="container">
          <SectionHeading
            eyebrow="More of the herd"
            title="Other cows who might need you."
            description="Every one of them has a name, a history and a monthly care plan."
            id="related-cows-heading"
            action={{ label: "See all cows", href: "/cows" }}
          />
          <div className="card-grid card-grid--3">
            {related.map((relatedCow) => (
              <CowCard key={relatedCow.slug} cow={relatedCow} />
            ))}
          </div>
          <Link href="/cows" className="text-link" style={{ marginBlockStart: "1.5rem" }}>
            <ArrowLeft aria-hidden="true" />
            Back to the whole herd
          </Link>
        </div>
      </section>
    </>
  );
}