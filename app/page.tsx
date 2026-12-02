import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  HandHeart,
  Heart,
  HeartHandshake,
  Home,
  Leaf,
  Quote,
  Share2,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
  Users,
  Wheat,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BlogCard } from "@/components/cards/BlogCard";
import { CowCard } from "@/components/cards/CowCard";
import { EventCard } from "@/components/cards/EventCard";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { DeferredTestimonial } from "@/components/home/DeferredTestimonial";
import { Hero } from "@/components/home/Hero";
import { CTABanner } from "@/components/ui/CTABanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { LotusDivider, Ornament } from "@/components/ui/Ornament";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { featuredCows } from "@/data/cows";
import { impactStats, sevaPackages } from "@/data/donation";
import { upcomingEvents } from "@/data/events";
import { galleryItems } from "@/data/gallery";
import { images } from "@/data/images";
import { posts } from "@/data/posts";
import { createPageMetadata, organizationJsonLd } from "@/lib/seo";
import { formatINR, siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Every Cow Deserves Love, Shelter and Care",
  description:
    "Gau Seva Goshala is a cow sanctuary near Hyderabad. Rescue, lifelong shelter, medical care, adoption and daily Gau Seva for 124 cows.",
  path: "/",
  image: images.hero,
});

const services = [
  {
    title: "Cow Rescue",
    icon: HandHeart,
    description:
      "Emergency response, safe transport and a quiet rehabilitation space for abandoned, injured and elderly cattle across southern Hyderabad.",
    href: "/our-work#rescue",
  },
  {
    title: "Shelter & Medical Care",
    icon: Stethoscope,
    description:
      "Dry, shaded bays and an on-call veterinary team. We treat the ordinary and the complicated, from hoof care to geriatric pain relief.",
    href: "/our-work#veterinary",
  },
  {
    title: "Fodder (Gau Grass) Seva",
    icon: Wheat,
    description:
      "Five acres of fodder, fair-price sourcing from local farmers, mineral supplements and a reserve for the summer lean months.",
    href: "/our-work#fodder",
  },
  {
    title: "Cow Adoption",
    icon: HeartHandshake,
    description:
      "Name a cow, cover her care and receive a monthly barn note. Her life at the goshala continues with her herd, safely.",
    href: "/adopt",
  },
  {
    title: "Panchagavya Products",
    icon: Sparkles,
    description:
      "Ghee, dhoop, diyas, soap and compost made on site in small batches — creating income for the shelter and rural women's livelihoods.",
    href: "/products",
  },
  {
    title: "Education & Awareness",
    icon: GraduationCap,
    description:
      "School visits, volunteer inductions and honest conversations about what a cow actually needs, without romantic myths.",
    href: "/our-work#education",
  },
];

const helpWays = [
  {
    title: "Donate",
    description: "₹500 feeds five cows for a day. Give once, or make it a monthly habit of care.",
    href: "/donate",
    icon: Heart,
    tone: "",
    cta: "Give now",
  },
  {
    title: "Sponsor fodder",
    description: "A week of green fodder for one cow, sourced fairly from farmers around the goshala.",
    href: "/donate#give",
    icon: Wheat,
    tone: "help-card--dark",
    cta: "Fund fodder",
  },
  {
    title: "Volunteer",
    description: "One shift a week is enough to become part of a cow's daily life. No prior experience required.",
    href: "/volunteer",
    icon: Users,
    tone: "",
    cta: "Join the team",
  },
  {
    title: "Spread the word",
    description: "Share a cow's story, bring a friend to an open day, or invite us to your workplace.",
    href: "/gallery",
    icon: Share2,
    tone: "help-card--saffron",
    cta: "See the impact",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />

      <Hero />

      <div className="container">
        <div className="impact-strip" aria-label="Our impact at a glance">
          {impactStats.map((stat) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              label={stat.label}
              prefix={stat.prefix}
              suffix={stat.suffix}
              detail={stat.detail}
            />
          ))}
          <p className="impact-strip__note">
            <ShieldCheck aria-hidden="true" />
            Demonstration figures — shown here with the transparency structure the live site would use. Audited numbers are published on our reports page.
          </p>
        </div>
      </div>

      <section className="section" aria-labelledby="story-heading">
        <div className="container split">
          <Reveal>
            <div className="about-collage">
              <Ornament className="ornament ornament--top-right" />
              <div className="about-collage__main">
                <Image
                  src={images.about.src}
                  alt={images.about.alt}
                  fill
                  sizes="(max-width: 768px) 75vw, 35vw"
                  placeholder={images.about.blurDataURL ? "blur" : "empty"}
                  blurDataURL={images.about.blurDataURL}
                />
              </div>
              <div className="about-collage__small">
                <Image
                  src={images.volunteers.src}
                  alt={images.volunteers.alt}
                  fill
                  sizes="(max-width: 768px) 40vw, 18vw"
                  placeholder={images.volunteers.blurDataURL ? "blur" : "empty"}
                  blurDataURL={images.volunteers.blurDataURL}
                />
              </div>
              <div className="about-collage__badge" aria-hidden="true">
                <strong>2014</strong>
                <span>The first six cows</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="about-copy">
              <p className="eyebrow">Our story</p>
              <h2 id="story-heading">A gate, six cows and a promise kept.</h2>
              <p>
                It began with a blind cow abandoned near a school in Moinalabad. Meera Krishnan
                and four neighbours leased one acre, built a simple shed and decided she would
                not be moved again. Twelve years later, the gate is still open.
              </p>
              <p style={{ marginBlockStart: "1rem" }}>
                The herd has grown to 124. The work has not changed: notice what is wrong early,
                keep the fodder clean, make the bedding dry and stay long enough to earn trust.
                Some cows arrive with injuries. All of them arrive with a history.
              </p>
              <blockquote className="about-quote">
                “A cow does not owe us her usefulness. She owes us nothing at all.”
              </blockquote>
              <div className="about-signature">
                <div className="about-signature__image">
                  <Image
                    src={images.portraits.meera.src}
                    alt={images.portraits.meera.alt}
                    fill
                    sizes="48px"
                  />
                </div>
                <div>
                  <strong>Meera Krishnan</strong>
                  <span>Founder &amp; Managing Trustee</span>
                </div>
              </div>
              <div className="hero__actions" style={{ marginBlockStart: "1.4rem" }}>
                <Link href="/about" className="text-link">
                  Read our story
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container">
        <LotusDivider />
      </div>

      <section className="section" aria-labelledby="services-heading">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title="Care that shows up, every day."
            description="Not a museum of cows. A working shelter with schedules, records, vets and a great deal of cleaning."
            id="services-heading"
            action={{ label: "Explore our work", href: "/our-work" }}
          />
          <div className="service-grid">
            {services.map(({ title, icon: Icon, description, href }, index) => (
              <Reveal key={title} delay={index * 0.04}>
                <Link href={href} className="service-card">
                  <div className="service-card__top">
                    <span className="service-card__icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="service-card__number" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="service-card__link">
                    Learn more <ArrowUpRight className="service-card__arrow" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="featured-cows-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Meet the herd"
            title="Three cows looking for their people."
            description="Adoption is a sponsorship from a distance. Your cow stays with her herd; you become part of her care."
            id="featured-cows-heading"
            action={{ label: "Meet all our cows", href: "/cows" }}
          />
          <div className="card-grid card-grid--3">
            {featuredCows.map((cow, index) => (
              <Reveal key={cow.slug} delay={index * 0.05}>
                <CowCard cow={cow} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="help-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Ways to help"
            title="Find the form of seva that fits your life."
            description="Give money, give time, give a skill or simply tell someone. Each path keeps the gate open."
            id="help-heading"
          />
          <div className="help-grid">
            {helpWays.map(({ title, description, href, icon: Icon, tone, cta }) => (
              <Reveal key={title}>
                <Link href={href} className={`help-card ${tone}`}>
                  <span className="help-card__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="help-card__link">
                    {cta} <ArrowRight aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--green seva-section on-dark" aria-labelledby="seva-heading">
        <Ornament className="ornament ornament--top-right" />
        <div className="container">
          <div className="seva-feature">
            <div className="seva-feature__intro">
              <p className="eyebrow">Gau seva packages</p>
              <h2 id="seva-heading">Small rituals. Real care.</h2>
              <p>
                Every package maps to an actual line item in our monthly care budget — fodder,
                medicines, bedding, repairs. Choose what feels meaningful; we will put it to work.
              </p>
              <div className="seva-feature__symbol">
                <Ornament />
              </div>
              <Link href="/donate" className="btn btn--primary btn--lg">
                <Heart aria-hidden="true" />
                Give a seva package
              </Link>
            </div>

            <div className="seva-grid">
              {sevaPackages.map((seva) => {
                const Icon =
                  seva.slug === "medical-care" ? Stethoscope : seva.slug === "shelter-bay" ? Home : sproutOrLeaf(seva.slug);
                return (
                  <Link
                    key={seva.slug}
                    href="/donate#give"
                    className="seva-card"
                  >
                    <span className="seva-card__icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <div className="seva-card__content">
                      <h3>{seva.title}</h3>
                      <p>{seva.description}</p>
                      <span className="seva-card__amount">
                        {formatINR(seva.amount)} · {seva.cadence}
                      </span>
                    </div>
                    <span className="seva-card__arrow" aria-hidden="true">
                      <ArrowRight />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="gallery-heading">
        <div className="container">
          <SectionHeading
            eyebrow="From the grounds"
            title="The ordinary look of care."
            description="Mud, marigold, morning light and a calf who has just discovered grass."
            id="gallery-heading"
            action={{ label: "Open the full gallery", href: "/gallery" }}
          />
          <div className="gallery-strip">
            {galleryItems.slice(0, 5).map((item, index) => (
              <Link
                key={item.id}
                href="/gallery"
                className={`gallery-strip__item${index === 0 ? " gallery-strip__item--large" : ""}`}
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes={index === 0 ? "(max-width: 768px) 100vw, 40vw" : "(max-width: 768px) 50vw, 20vw"}
                  placeholder={item.image.blurDataURL ? "blur" : "empty"}
                  blurDataURL={item.image.blurDataURL}
                />
                <span className="gallery-strip__caption">
                  <span>
                    <strong>{item.title}</strong>
                    {item.category}
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="testimonials-heading">
        <div className="container">
          <SectionHeading
            eyebrow="From our community"
            title="Trust is built in details."
            description="What sponsors, visitors and volunteers say about the way the goshala is run."
            id="testimonials-heading"
          />
          <Reveal>
            <DeferredTestimonial />
          </Reveal>
          <p className="form__note" style={{ marginBlockStart: "0.8rem" }}>
            <Quote aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem", display: "inline", verticalAlign: "-2px" }} />{" "}
            Testimonials are illustrative placeholders for this demonstration site.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="events-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Upcoming at the goshala"
            title="Come stand beside the herd."
            description="Festivals, open days and working mornings. There is always a place for an extra pair of hands."
            id="events-heading"
            action={{ label: "All events", href: "/events" }}
          />
          <div className="card-grid card-grid--3">
            {upcomingEvents.slice(0, 3).map((event) => (
              <Reveal key={event.slug}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="journal-heading">
        <div className="container">
          <SectionHeading
            eyebrow="From the journal"
            title="Stories, not slogans."
            description="The wet mornings, the medical charts, the quiet reasons this work matters."
            id="journal-heading"
            action={{ label: "Read the journal", href: "/blog" }}
          />
          <div className="card-grid card-grid--3">
            {posts.slice(0, 3).map((post) => (
              <Reveal key={post.slug}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Your ₹500 keeps five cows fed tomorrow."
        description="No dramatic overheads. Just fodder, water, medicine and the people who show up. Give once, or walk with us every month."
        image={images.cowSunset}
        eyebrow="The next morning needs you"
      />

      <section className="section section--tight" aria-labelledby="newsletter-home-heading">
        <div className="container">
          <div className="newsletter-panel">
            <div>
              <p className="eyebrow">A letter from the goshala</p>
              <h2 id="newsletter-home-heading">Be part of the ordinary days.</h2>
              <p>
                One considered update a month: new arrivals, senior-cow notes, festivals and what
                the herd needs next. We do not sell your address.
              </p>
              <div className="newsletter-panel__chips">
                <span className="tag tag--outline">New rescues</span>
                <span className="tag tag--outline">Barn notes</span>
                <span className="tag tag--outline">Festival invitations</span>
              </div>
            </div>
            <div>
              <NewsletterForm />
              <p className="form__note" style={{ marginBlockStart: "0.6rem" }}>
                Demo signup only — no mailing provider is connected. {siteConfig.newsletter.note}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function sproutOrLeaf(slug: string) {
  if (slug === "feed-a-cow") return Wheat;
  if (slug === "weekly-fodder") return Sprout;
  if (slug === "monthly-care") return HeartHandshake;
  return Leaf;
}