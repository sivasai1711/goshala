import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, Landmark, MapPin, Sprout, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CTABanner } from "@/components/ui/CTABanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  milestones,
  partners,
  registrations,
  team,
  trustees,
  values,
} from "@/data/about";
import { images } from "@/data/images";
import { createPageMetadata, organizationJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Our Story, Mission and Trustees",
  description:
    "Twelve years, 386 rescues and one promise: a safe home for life. Meet the people, values and registrations behind Gau Seva Goshala.",
  path: "/about",
  image: images.about,
});

const valueIcons = [BadgeCheck, ArrowRight, Landmark, Sprout, MapPin, Users];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <PageHero
        eyebrow="Our story"
        title="A sanctuary built on ordinary mornings."
        description="Gau Seva Goshala began with one blind cow and a borrowed acre. Twelve years later, it is a working home for 124 rescued cattle — and a promise that none of them will be moved again."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
        aside={
          <>
            <p className="tag">Est. 2014 · Shamshabad</p>
            <div className="page-hero__rule" />
            <p>
              <strong style={{ color: "var(--green-900)" }}>{siteConfig.name}</strong> is a
              registered public charitable trust. Our herd, our books and our gate are open to
              donors and visitors.
            </p>
            <Link href="/transparency" className="text-link">
              Read our reports
              <ArrowRight aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section className="section section--tight" aria-labelledby="founder-story-heading">
        <div className="container split split--asymmetric">
          <Reveal>
            <div className="about-collage">
              <div className="about-collage__main">
                <Image
                  src={images.about.src}
                  alt={images.about.alt}
                  fill
                  sizes="(max-width: 768px) 80vw, 34vw"
                  priority
                  placeholder={images.about.blurDataURL ? "blur" : "empty"}
                  blurDataURL={images.about.blurDataURL}
                />
              </div>
              <div className="about-collage__small">
                <Image
                  src={images.rescue.src}
                  alt={images.rescue.alt}
                  fill
                  sizes="(max-width: 768px) 45vw, 18vw"
                  placeholder={images.rescue.blurDataURL ? "blur" : "empty"}
                  blurDataURL={images.rescue.blurDataURL}
                />
              </div>
              <div className="about-collage__badge" aria-hidden="true">
                <strong>386</strong>
                <span>lives brought to safety</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="about-copy">
              <p className="eyebrow">Where it began</p>
              <h2 id="founder-story-heading">The cow at the school gate.</h2>
              <p>
                In 2014, a blind cow was found tethered near a school in Moinalabad. She was old,
                thin and had been left without water. Meera Krishnan, then a schoolteacher, spent
                the afternoon walking her to a shaded field. By evening, she had decided the animal
                would not be moved again.
              </p>
              <p style={{ marginBlock: "1rem" }}>
                Four neighbours helped lease a single acre. A local carpenter built a simple shed.
                The first six cows arrived within a month — three rescued from a closed dairy, two
                surrendered by elderly owners and one found on the highway. What began as a
                practical response became a permanent institution.
              </p>
              <p>
                The goshala is not a rescue centre that rehomes animals. It is a home. Cows arrive,
                receive care and stay. That decision shapes everything: the size of the herd, the
                focus on geriatric medicine, the fodder budget, the need for a reserve.
              </p>
              <blockquote className="about-quote">
                “We are not here to make a beautiful story out of an animal&apos;s suffering. We
                are here to make sure the suffering stops.”
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="mission-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Mission & vision"
            title="What we are trying to build."
            description="A shelter is a means, not an end. The larger aim is a culture in which animal care is ordinary, informed and honest."
            id="mission-heading"
          />
          <div className="policy-grid">
            <div className="policy-card">
              <p className="eyebrow">Our mission</p>
              <h3>Care for every cow who reaches our gate.</h3>
              <p>
                To provide lifelong shelter, veterinary care and dignified old age to rescued,
                abandoned and abused cattle in and around Hyderabad — without the pressure to be
                productive, profitable or convenient.
              </p>
            </div>
            <div className="policy-card">
              <p className="eyebrow">Our vision</p>
              <h3>A functioning local ecology of care.</h3>
              <p>
                A future where cow protection includes fair fodder farmers, paid caretakers,
                open records, composting, biogas and honest public education — not just sentiment
                and a metal gate.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-heading">
        <div className="container">
          <SectionHeading
            eyebrow="What guides us"
            title="Six commitments we try to live by."
            description="These are written for the days when the work is hard, the money is short or the easy answer is to make the animal an advertisement."
            id="values-heading"
          />
          <div className="values-grid">
            {values.map((value, index) => {
              const Icon = valueIcons[index] ?? BadgeCheck;
              return (
                <Reveal key={value.title} delay={index * 0.03}>
                  <article className="value-card">
                    <Icon aria-hidden="true" />
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="founder-message-heading">
        <div className="container">
          <div className="founder-note">
            <div className="founder-note__image">
              <Image
                src={images.portraits.meera.src}
                alt={images.portraits.meera.alt}
                fill
                sizes="(max-width: 800px) 100vw, 30vw"
                placeholder={images.portraits.meera.blurDataURL ? "blur" : "empty"}
                blurDataURL={images.portraits.meera.blurDataURL}
              />
            </div>
            <div>
              <p className="founder-note__eyebrow">A note from our founder</p>
              <h2 id="founder-message-heading" style={{ color: "var(--cream)", marginBlock: "0.4rem 0.9rem" }}>
                “We stay for the unglamorous part.”
              </h2>
              <blockquote>
                The rescue gets attention. The next ten years of hoof trimming does not. A
                goshala is not proved by its first photographs; it is proved by the condition of
                its oldest cow on a rainy Tuesday when no one is visiting.
              </blockquote>
              <p>
                Friends often ask how we choose which cows to take. We do not choose by beauty,
                breed or milk yield. We choose by need. The result is a herd of individuals:
                blind seniors, a retired bull-cart animal, calves who arrived before they had
                names, cows who had never tasted green grass. They are all equally ours.
              </p>
              <p style={{ marginBlockStart: "0.8rem" }}>
                Thank you for being part of the ordinary days. Your donation is not a gesture. It
                buys a scoop of fodder, a clean bucket of water and the attention of someone who
                will notice when a cow stops eating. That is the whole architecture of mercy.
              </p>
              <p className="founder-note__signature">मीरा कृष्णन · Meera Krishnan</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="timeline-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Milestones"
            title="Twelve years, learned slowly."
            description="The herd did not appear at once. The systems did not either."
            id="timeline-heading"
          />
          <div className="timeline">
            {milestones.map((milestone) => (
              <div className="timeline__item" key={milestone.year}>
                <span className="timeline__year">{milestone.year}</span>
                <div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="team-heading">
        <div className="container">
          <SectionHeading
            eyebrow="The people"
            title="The herd does not run itself."
            description="Caretakers, trustees, veterinarians and volunteers — the work is collective and most of it happens before breakfast."
            id="team-heading"
          />
          <h3 style={{ marginBlock: "0 1rem", fontSize: "1.4rem" }}>Trustees & leadership</h3>
          <div className="team-grid" style={{ marginBlockEnd: "2.5rem" }}>
            {trustees.map((person) => (
              <PersonCard key={`${person.name}-${person.role}`} person={person} />
            ))}
          </div>
          <h3 style={{ marginBlock: "0 1rem", fontSize: "1.4rem" }}>The care team</h3>
          <div className="team-grid">
            {team.map((person) => (
              <PersonCard key={`${person.name}-${person.role}`} person={person} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="registrations-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Registrations & certificates"
            title="Legitimacy belongs on the website."
            description="Our registration and tax details are placeholders in this demo. In production they would link directly to scanned certificates."
            id="registrations-heading"
            action={{ label: "See transparency page", href: "/transparency" }}
          />
          <div className="certificate-strip">
            {registrations.map((registration) => (
              <div className="certificate-card" key={registration.label}>
                <div className="certificate-card__icon">
                  <Landmark aria-hidden="true" />
                </div>
                <div>
                  <h3>{registration.label}</h3>
                  <p>{registration.number}</p>
                  <span>{registration.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="partners-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Partners"
            title="Better together, with clear boundaries."
            description="Our partners are named with their actual role: veterinary support, fodder supply, funding, advocacy or volunteer logistics."
            id="partners-heading"
          />
          <div className="partners-grid">
            {partners.map((partner) => (
              <div className="partner-card" key={partner.name}>
                <strong>{partner.name}</strong>
                <span>{partner.type}</span>
                <p>{partner.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Help us keep the gate open."
        description="A monthly gift, a sponsored cow, a few hours on a Saturday. Whatever you can offer, it becomes part of a working morning."
        image={images.volunteersGroup}
        secondaryLabel="Meet the cows"
        secondaryHref="/cows"
      />
    </>
  );
}

function PersonCard({ person }: { person: (typeof team)[number] }) {
  return (
    <article className="team-card">
      <div className="team-card__image">
        <Image
          src={person.image.src}
          alt={person.image.alt}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          placeholder={person.image.blurDataURL ? "blur" : "empty"}
          blurDataURL={person.image.blurDataURL}
        />
      </div>
      <div className="team-card__body">
        <h3>{person.name}</h3>
        <p className="team-card__role">{person.role}</p>
        <p>{person.bio}</p>
        <p className="team-card__loc">
          <MapPin aria-hidden="true" /> {person.location}
        </p>
      </div>
    </article>
  );
}