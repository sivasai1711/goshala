import type { Metadata } from "next";
import { ArrowRight, Check, Clock, HeartHandshake, MapPin, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { VolunteerForm } from "@/components/forms/VolunteerForm";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqsByCategory } from "@/data/faqs";
import { images } from "@/data/images";
import { safetyGuidelines, volunteerRoles, volunteerSchedule } from "@/data/volunteer";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Volunteer at the Goshala",
  description:
    "Spend a morning with the herd. Volunteer roles in feeding, barn care, veterinary support, events, photography and remote professional skills.",
  path: "/volunteer",
  image: images.volunteers,
});

const volunteerFaqs = faqsByCategory("Volunteering");

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Volunteer"
        title="Give a morning. Leave with a different kind of tired."
        description="There is no romantic montage. There is fodder to carry, bedding to change and a cow who will eventually let you stand beside her. That is the whole invitation."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Volunteer" }]}
        actions={
          <>
            <Link href="#volunteer-form" className="btn btn--primary btn--lg">
              <HeartHandshake aria-hidden="true" />
              Apply to volunteer
            </Link>
            <Link href="/faq#volunteering" className="btn btn--secondary btn--lg">
              Read volunteer FAQs
              <ArrowRight aria-hidden="true" />
            </Link>
          </>
        }
        aside={
          <>
            <p className="tag">One shift a week</p>
            <div className="page-hero__rule" />
            <p>
              <strong style={{ color: "var(--green-900)" }}>214+</strong> people have volunteered
              since 2014. Most roles need no animal-handling experience — only punctuality and care.
            </p>
          </>
        }
      />

      <section className="section section--tight">
        <div className="container split">
          <div className="media-frame media-frame--wide">
            <Image
              src={images.volunteersGroup.src}
              alt={images.volunteersGroup.alt}
              fill
              sizes="(max-width: 768px) 100vw, 48vw"
              priority
              placeholder={images.volunteersGroup.blurDataURL ? "blur" : "empty"}
              blurDataURL={images.volunteersGroup.blurDataURL}
            />
          </div>
          <div>
            <p className="eyebrow">Why volunteer</p>
            <h2>Because a schedule is a form of love.</h2>
            <p className="lede" style={{ marginBlock: "1rem 1.5rem" }}>
              Cows learn people through repetition. A volunteer who arrives at the same time each
              week becomes part of the herd&apos;s expectation. That reliability is more valuable
              than a one-off burst of enthusiasm.
            </p>
            <ul className="detail-list">
              <li><Check aria-hidden="true" /> Learn animal handling from experienced caretakers</li>
              <li><Check aria-hidden="true" /> Work outdoors with a clear, useful task</li>
              <li><Check aria-hidden="true" /> Join a community that takes the unglamorous part seriously</li>
              <li><Check aria-hidden="true" /> Bring a skill — translation, design, accounting, photography</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="roles-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Roles"
            title="Where you can be useful."
            description="Roles are matched to temperament, experience and availability. We would rather place you well than sign you up quickly."
            id="roles-heading"
          />
          <div className="role-grid">
            {volunteerRoles.map((role) => (
              <article className="role-card" key={role.slug}>
                <span className="role-card__commit">{role.commitment}</span>
                <h3>{role.title}</h3>
                <p>{role.description}</p>
                <ul>
                  {role.requirements.map((requirement) => (
                    <li key={requirement}>
                      <Check aria-hidden="true" />
                      {requirement}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="schedule-heading">
        <div className="container">
          <div className="content-grid">
            <div>
              <SectionHeading
                eyebrow="Schedule & safety"
                title="Read this before you arrive."
                description="The cows have a fixed routine. Following it is the first act of care."
                id="schedule-heading"
              />
              <div className="surface-panel" style={{ marginBlockEnd: "1.5rem" }}>
                <h3 style={{ fontSize: "1.4rem", marginBlockEnd: "0.7rem" }}>Weekly rhythm</h3>
                <ul className="schedule-list">
                  {volunteerSchedule.map((slot) => (
                    <li key={`${slot.day}-${slot.time}`}>
                      <div>
                        <strong>{slot.day}</strong>
                        <span>{slot.time}</span>
                      </div>
                      <span>{slot.activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="note">
                <Clock aria-hidden="true" />
                <p>
                  Arrive 10 minutes before your shift. Late arrivals disrupt the feeding round.
                  If you cannot come, message the coordinator — not showing up means a cow waits on
                  a meal someone else has to cover.
                </p>
              </div>
            </div>

            <aside className="sticky-aside">
              <div className="sidebar-card">
                <h3>Safety first, always</h3>
                <ol className="guideline-list">
                  {safetyGuidelines.map((guideline) => (
                    <li key={guideline}>{guideline}</li>
                  ))}
                </ol>
              </div>
              <div className="sidebar-card">
                <h3>What to bring</h3>
                <ul>
                  <li><Check aria-hidden="true" /> Closed, sturdy shoes</li>
                  <li><Check aria-hidden="true" /> Work clothes you can get dusty</li>
                  <li><Check aria-hidden="true" /> A refillable water bottle</li>
                  <li><Check aria-hidden="true" /> A cap and sunscreen</li>
                  <li><Check aria-hidden="true" /> No outside food for the animals</li>
                </ul>
              </div>
              <div className="sidebar-card sidebar-card--accent">
                <h3>Accessibility</h3>
                <p>
                  The visitor path and main barn are step-free. Some older bays are easier to
                  access with assistance. Tell us in advance and we will plan a role that works.
                </p>
                <p style={{ marginBlockStart: "0.5rem" }}>
                  <MapPin aria-hidden="true" style={{ width: "0.9rem", height: "0.9rem", display: "inline", verticalAlign: "-2px" }} />{" "}
                  Moinalabad, Shamshabad, Hyderabad.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--sand" id="volunteer-form" aria-labelledby="volunteer-form-heading">
        <div className="container form-layout">
          <div className="form-panel">
            <div className="form-panel__header">
              <p className="eyebrow">Volunteer application</p>
              <h2 id="volunteer-form-heading">Tell us how you would like to help.</h2>
              <p>
                Submitting this form does not commit you to anything. The coordinator will arrange a
                short call and invite you to the next induction.
              </p>
            </div>
            <VolunteerForm />
          </div>
          <aside className="sticky-aside">
            <div className="sidebar-card">
              <h3>Induction</h3>
              <p>
                Every volunteer attends a 20-minute safety and orientation session before entering
                the barns. It covers handling, hygiene, animal body language and emergency protocol.
              </p>
            </div>
            <div className="sidebar-card">
              <h3>Groups & CSR</h3>
              <p>
                Corporate teams, college groups and school groups are welcome by prior arrangement.
                We can design a half-day that is genuinely useful, not a photo opportunity.
              </p>
              <Link href="/contact" className="text-link" style={{ marginBlockStart: "0.7rem" }}>
                Talk about a group <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="note">
              <ShieldCheck aria-hidden="true" />
              <p>
                Volunteers under 16 must be accompanied by a parent or guardian. Veterinary support
                is limited to adults with relevant animal-handling experience.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="volunteer-faq-heading">
        <div className="container container--narrow">
          <SectionHeading
            eyebrow="Volunteer questions"
            title="Before you sign up."
            description="Practical answers about age, schedule and what the work actually involves."
            id="volunteer-faq-heading"
            align="center"
          />
          <Accordion items={volunteerFaqs.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))} />
        </div>
      </section>
    </>
  );
}