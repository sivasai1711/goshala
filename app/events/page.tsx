import type { Metadata } from "next";
import { ArrowRight, CalendarDays, HeartHandshake } from "lucide-react";
import Link from "next/link";
import { EventCard } from "@/components/cards/EventCard";
import { CTABanner } from "@/components/ui/CTABanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pastEvents, upcomingEvents } from "@/data/events";
import { images } from "@/data/images";
import { createPageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Events & Festivals at the Goshala",
  description:
    "Gopashtami, Makar Sankranti Go Puja, open days and volunteer seva mornings at Gau Seva Goshala near Hyderabad. Everyone is welcome.",
  path: "/events",
  image: images.festival,
});

export default function EventsPage() {
  const nextEvent = upcomingEvents[0];

  return (
    <>
      <PageHero
        eyebrow="Events & festivals"
        title="The gate is open. Come stand beside the herd."
        description="Some days are for celebration, some are for work. All of them are better with visitors who want to understand the place, not just photograph it."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Events" }]}
        aside={
          nextEvent ? (
            <>
              <p className="tag tag--saffron">
                <CalendarDays aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem" }} />
                Next event
              </p>
              <div className="page-hero__rule" />
              <p>
                <strong style={{ color: "var(--green-900)" }}>{nextEvent.title}</strong>
                <br />
                {formatDate(nextEvent.startDate)} · {nextEvent.time}
              </p>
              <Link href={`/events/${nextEvent.slug}`} className="text-link">
                Event details <ArrowRight aria-hidden="true" />
              </Link>
            </>
          ) : undefined
        }
      />

      <section className="section section--tight" aria-labelledby="upcoming-events-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Upcoming"
            title="Dates for your diary."
            description="Open days are relaxed; festivals are fuller; seva days are for people who want to work. Choose the day that fits."
            id="upcoming-events-heading"
          />
          <div className="card-grid card-grid--3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
          <div className="note" style={{ marginBlockStart: "1.5rem" }}>
            <HeartHandshake aria-hidden="true" />
            <p>
              Large groups, school visits and media must pre-register. Email{" "}
              <a href="mailto:hello@gausevagoshala.org" className="link-inline">
                hello@gausevagoshala.org
              </a>{" "}
              so we can plan space and parking around the animals&apos; routine.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="past-events-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Past events"
            title="What the year looked like."
            description="A record of the days that brought people through the gate — including the numbers, not just the photographs."
            id="past-events-heading"
            action={{ label: "See the gallery", href: "/gallery" }}
          />
          <div className="card-grid card-grid--3">
            {pastEvents.map((event) => (
              <EventCard key={event.slug} event={event} isPast />
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Cannot make a festival? Make an ordinary Tuesday."
        description="Volunteer on a weekday morning, or send a donation for the fodder that makes every event possible."
        image={images.festivalAlt}
        secondaryLabel="Volunteer with us"
        secondaryHref="/volunteer"
      />
    </>
  );
}