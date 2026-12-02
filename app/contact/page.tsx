import type { Metadata } from "next";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/data/images";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig, whatsappHref } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Call, WhatsApp, email or visit Gau Seva Goshala near Shamshabad, Hyderabad. Contact details, office hours and a direct message form.",
  path: "/contact",
  image: images.cowField,
});

const socialLinks = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "YouTube", href: siteConfig.social.youtube, Icon: YoutubeIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedinIcon },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="A phone number, a real person, a working shelter."
        description="For adoptions, donations, volunteering, visits or a difficult question — reach the team directly. We are a small operation, so some replies arrive after the morning feeding round."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        aside={
          <>
            <p className="tag tag--saffron">Response within 2 working days</p>
            <div className="page-hero__rule" />
            <p>
              For an animal emergency, please call. Email is not monitored continuously and the
              rescue team needs a location and a description by phone.
            </p>
            <a href={`tel:${siteConfig.contact.phoneHref}`} className="text-link">
              {siteConfig.contact.phoneDisplay}
              <ArrowRight aria-hidden="true" />
            </a>
          </>
        }
      />

      <section className="section section--tight" aria-labelledby="contact-options-heading">
        <div className="container">
          <h2 id="contact-options-heading" className="sr-only">Ways to reach us</h2>
          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-card__icon">
                <Phone aria-hidden="true" />
              </span>
              <div>
                <h3>Telephone</h3>
                <a href={`tel:${siteConfig.contact.phoneHref}`}>{siteConfig.contact.phoneDisplay}</a>
                <p>Daily, 7:00 am – 6:30 pm</p>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-card__icon">
                <MessageCircle aria-hidden="true" />
              </span>
              <div>
                <h3>WhatsApp</h3>
                <a href={whatsappHref("Namaste! I would like to speak to the Gau Seva Goshala team.")} target="_blank" rel="noopener noreferrer">
                  Message the team
                </a>
                <p>Best for product enquiries and visit photos</p>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-card__icon">
                <Mail aria-hidden="true" />
              </span>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
                <p>General enquiries &amp; partnerships</p>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-card__icon">
                <MapPin aria-hidden="true" />
              </span>
              <div>
                <h3>Visit</h3>
                <p>
                  {siteConfig.contact.address.line2}, {siteConfig.contact.address.city} —{" "}
                  {siteConfig.contact.address.state} {siteConfig.contact.address.postalCode}
                </p>
                <Link href="/visit" className="link-inline" style={{ fontSize: "0.78rem" }}>
                  Directions & timings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="contact-form-heading">
        <div className="container form-layout">
          <div className="form-panel">
            <div className="form-panel__header">
              <p className="eyebrow">Write to us</p>
              <h2 id="contact-form-heading">What would you like to ask?</h2>
              <p>
                Tell us a little context so we can route your message to the right person — a
                donation receipt, adoption coordinator, volunteer lead or the care team.
              </p>
            </div>
            <ContactForm />
          </div>

          <aside className="sticky-aside">
            <div className="map-card">
              <Image
                src={images.map.src}
                alt={images.map.alt}
                width={1200}
                height={760}
                sizes="(max-width: 992px) 100vw, 32vw"
                unoptimized
              />
              <div className="map-card__overlay">
                <div>
                  <strong>{siteConfig.name}</strong>
                  Moinalabad, Shamshabad
                </div>
                <Link href="/visit" className="tag" style={{ whiteSpace: "nowrap" }}>
                  Visit page
                </Link>
              </div>
            </div>

            <div className="sidebar-card">
              <h3>Office & calling hours</h3>
              <ul className="hours-list">
                {siteConfig.contact.timings.map((timing) => (
                  <li key={timing.hours}>
                    {timing.days} <span>{timing.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="form__note" style={{ marginBlockStart: "0.6rem" }}>
                <Clock aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem", display: "inline", verticalAlign: "-2px" }} />{" "}
                The phone is answered by caretakers between barn rounds. Please leave a message if
                we miss you.
              </p>
            </div>

            <div className="sidebar-card">
              <h3>Donations & 80G</h3>
              <p>
                For receipts, bank details or monthly-giving changes, email{" "}
                <a href={`mailto:${siteConfig.contact.donorEmail}`} className="link-inline">
                  {siteConfig.contact.donorEmail}
                </a>. For adoption, mention the cow&apos;s name.
              </p>
              <Link href="/donate" className="text-link" style={{ marginBlockStart: "0.8rem" }}>
                Donation information <ArrowRight aria-hidden="true" />
              </Link>
            </div>

            <div className="sidebar-card sidebar-card--accent">
              <h3>Follow the work</h3>
              <div className="social-links" aria-label="Social media">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
                    <Icon aria-hidden="true" />
                  </a>
                ))}
              </div>
              <p style={{ marginBlockStart: "0.7rem" }}>
                We post rescue updates, barn notes and festival invitations. No graphic content and
                no daily fundraising appeals.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}