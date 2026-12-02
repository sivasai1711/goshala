import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Clock, Heart, MapPin, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { events, getEvent, pastEvents, upcomingEvents } from "@/data/events";
import { formatDate, siteConfig } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return { title: "Event not found" };
  return createPageMetadata({
    title: event.title,
    description: event.summary,
    path: `/events/${event.slug}`,
    image: event.image,
    type: "article",
  });
}

export default async function EventDetailPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const isPast = event.startDate < "2027-01-01";
  const otherEvents = [...upcomingEvents, ...pastEvents].filter((item) => item.slug !== event.slug).slice(0, 2);

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.startDate,
    description: event.summary,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: `${siteConfig.name} — ${event.venue}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.contact.address.line2,
        addressLocality: siteConfig.contact.address.city,
        addressRegion: siteConfig.contact.address.state,
        postalCode: siteConfig.contact.address.postalCode,
        addressCountry: "IN",
      },
    },
    organizer: { "@type": "NGO", name: siteConfig.name, url: siteConfig.url },
    image: [event.image.src],
  };

  return (
    <>
      <JsonLd data={eventJsonLd} />
      <header className="event-detail-header">
        <div className="container">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Events", href: "/events" }, { label: event.title }]}
          />
          <div style={{ maxWidth: "52rem", marginBlockStart: "1.5rem" }}>
            <div className="cluster" style={{ marginBlockEnd: "0.8rem" }}>
              <span className={isPast ? "tag tag--outline" : "tag tag--saffron"}>{isPast ? "Past event" : event.category}</span>
              <span className="tag tag--outline">{event.city}</span>
            </div>
            <h1 className="title-xl" style={{ maxWidth: "18ch" }}>{event.title}</h1>
            <p className="lede" style={{ marginBlockStart: "1rem" }}>{event.summary}</p>
          </div>
        </div>
      </header>

      <section className="section section--flush">
        <div className="container">
          <div className="event-detail">
            <div>
              <div className="event-detail__hero">
                <Image
                  src={event.image.src}
                  alt={event.image.alt}
                  fill
                  priority
                  sizes="(max-width: 992px) 100vw, 65vw"
                  placeholder={event.image.blurDataURL ? "blur" : "empty"}
                  blurDataURL={event.image.blurDataURL}
                />
              </div>

              <div className="event-body">
                {event.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                <h2>What to expect</h2>
                <div className="highlight-grid">
                  {event.highlights.map((highlight) => (
                    <div className="highlight" key={highlight}>
                      <CheckCircle2 aria-hidden="true" />
                      {highlight}
                    </div>
                  ))}
                </div>

                <div className="note" style={{ marginBlockStart: "1rem" }}>
                  <Users aria-hidden="true" />
                  <p>{event.registrationNote}</p>
                </div>
              </div>

              <div className="hero__actions" style={{ marginBlockStart: "1.5rem" }}>
                <Link href="/contact" className="btn btn--primary">
                  <Heart aria-hidden="true" />
                  Register interest
                </Link>
                <Link href="/events" className="btn btn--secondary">
                  <ArrowLeft aria-hidden="true" />
                  All events
                </Link>
              </div>
            </div>

            <aside className="sticky-aside">
              <div className="event-info-card">
                <h2>Practical information</h2>
                <ul className="event-info-list">
                  <li>
                    <CalendarDays aria-hidden="true" />
                    <div>
                      <strong>Date</strong>
                      {formatDate(event.startDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                    </div>
                  </li>
                  <li>
                    <Clock aria-hidden="true" />
                    <div>
                      <strong>Time</strong>
                      {event.time}
                    </div>
                  </li>
                  <li>
                    <MapPin aria-hidden="true" />
                    <div>
                      <strong>Venue</strong>
                      {event.venue}, {event.city}
                    </div>
                  </li>
                </ul>
                <Link href="/visit" className="btn btn--secondary btn--block" style={{ marginBlockStart: "1rem" }}>
                  Directions & visitor guide
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>

              <div className="sidebar-card">
                <h3>Entry & donations</h3>
                <p>
                  Most events are free to attend. Donations towards the shared meal or a specific
                  programme are welcome but never required. We do not charge for darshan or access
                  to the herd.
                </p>
              </div>

              <div className="sidebar-card sidebar-card--accent">
                <h3>Bring</h3>
                <p>
                  Reusable water, closed shoes, sun protection, and an umbrella if the forecast is
                  uncertain. Please leave balloons, plastic bags and your dog at home.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="more-events-heading">
        <div className="container">
          <SectionHeading
            eyebrow="More to come"
            title="Other days at the goshala."
            description="Every season has its own rhythm and its own way of needing help."
            id="more-events-heading"
            action={{ label: "All events", href: "/events" }}
          />
          <div className="card-grid card-grid--2">
            {otherEvents.map((other) => (
              <div className="policy-card" key={other.slug}>
                <p className="eyebrow">{other.category}</p>
                <h3>{other.title}</h3>
                <p>{other.summary}</p>
                <Link href={`/events/${other.slug}`} className="text-link" style={{ marginBlockStart: "0.8rem" }}>
                  View event <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}