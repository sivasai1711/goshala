import type { Metadata } from "next";
import { Camera, Heart } from "lucide-react";
import Link from "next/link";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/data/images";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Gallery — Life at the Goshala",
  description:
    "Photographs of rescues, daily life, festivals and volunteers at Gau Seva Goshala. A visual record of ordinary cow care near Hyderabad.",
  path: "/gallery",
  image: images.cowSunset,
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Mud, marigold and morning light."
        description="No stock-photo sentiment here — just a record of the herd, the caretakers and the days that make up a year at the goshala."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        aside={
          <>
            <p className="tag">
              <Camera aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem" }} />
              12 photographs
            </p>
            <div className="page-hero__rule" />
            <p>
              Photographs are placeholders from freely licensed sources for this demonstration.
              A production site would use the goshala&apos;s own archive with consent and captions.
            </p>
          </>
        }
      />

      <section className="page-section" aria-label="Photo gallery">
        <div className="container">
          <GalleryGrid />
        </div>
      </section>

      <section className="section section--cream section--tight" aria-labelledby="gallery-cta-heading">
        <div className="container section-heading section-heading--center">
          <div className="section-heading__main">
            <p className="eyebrow">Be in the next frame</p>
            <h2 id="gallery-cta-heading">Come and make an ordinary morning.</h2>
            <p className="lede">
              Volunteer shifts, open days and festival invitations are how most of these
              photographs happen.
            </p>
            <div className="hero__actions" style={{ justifyContent: "center" }}>
              <Link href="/volunteer" className="btn btn--primary">
                <Heart aria-hidden="true" />
                Volunteer with us
              </Link>
              <Link href="/events" className="btn btn--secondary">
                Upcoming events
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}