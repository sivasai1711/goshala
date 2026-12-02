import { ArrowRight, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/site";
import type { Event } from "@/types";

interface EventCardProps {
  event: Event;
  isPast?: boolean;
}

export function EventCard({ event, isPast = false }: EventCardProps) {
  const date = new Date(`${event.startDate}T09:00:00+05:30`);
  const day = new Intl.DateTimeFormat("en-IN", { day: "2-digit", timeZone: "Asia/Kolkata" }).format(date);
  const month = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "Asia/Kolkata" }).format(date);
  const weekday = new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "Asia/Kolkata" }).format(date);

  return (
    <article className={`event-card${isPast ? " past-event" : ""}`}>
      <div className="event-card__media">
        <Image
          src={event.image.src}
          alt={event.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          placeholder={event.image.blurDataURL ? "blur" : "empty"}
          blurDataURL={event.image.blurDataURL}
        />
        <span className={`tag event-card__category${isPast ? " tag--outline" : " tag--white"}`}>
          {isPast ? "Past event" : event.category}
        </span>
      </div>
      <div className="event-card__body">
        <div className="event-date" aria-hidden="true">
          <span className="event-date__month">{month}</span>
          <span className="event-date__day">{day}</span>
          <span className="event-date__weekday">{weekday}</span>
        </div>
        <div className="event-card__content">
          <h3 className="event-card__title">
            <Link href={`/events/${event.slug}`}>{event.title}</Link>
          </h3>
          <p className="event-card__summary">{event.summary}</p>
          <div className="event-card__meta">
            <span>
              <Clock aria-hidden="true" />
              {event.time}
            </span>
            <span>
              <MapPin aria-hidden="true" />
              {event.venue}
            </span>
          </div>
          <Link href={`/events/${event.slug}`} className="event-card__link">
            {isPast ? "See what happened" : "Event details"}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
      <span className="sr-only">{formatDate(event.startDate)}</span>
    </article>
  );
}