import type { Metadata } from "next";
import { ArrowRight, Download, FileText, Info, Landmark, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { FundUsageChart } from "@/components/transparency/FundUsageChart";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqsFor } from "@/data/faqs";
import { images } from "@/data/images";
import { accountabilityStats, certificates, fundPolicy, fundUsage, reports } from "@/data/transparency";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Transparency & Annual Reports",
  description:
    "See how Gau Seva Goshala uses donations: fund allocation, annual reports, 80G and 12A certificates, reserves policy and audited accounts.",
  path: "/transparency",
  image: images.cowField,
});

const transparencyFaqs = faqsFor(["Transparency", "Donations & Tax"]);

export default function TransparencyPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparency & reports"
        title="Trust should be inspectable."
        description="What comes in, what goes out, what is still short. We publish the shape of our finances because donors deserve to see the whole picture, not only the uplifting part."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Transparency" }]}
        aside={
          <>
            <p className="tag">
              <ShieldCheck aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem" }} />
              Public reports
            </p>
            <div className="page-hero__rule" />
            <p>
              Every number on this page is illustrative placeholder content for a demonstration
              site. Real audited figures and certificates must replace them before launch.
            </p>
            <Link href="/contact" className="text-link">
              Ask a financial question
              <ArrowRight aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section className="section section--tight" aria-labelledby="accountability-heading">
        <div className="container">
          <h2 id="accountability-heading" className="sr-only">
            Accountability at a glance
          </h2>
          <div className="accountability-grid">
            {accountabilityStats.map((stat) => (
              <div className="accountability-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="note" style={{ marginBlockStart: "1.2rem" }}>
            <Info aria-hidden="true" />
            <p>
              The trust aims to hold three months of core costs in reserve. It currently holds
              about seven weeks. This gap is the single biggest financial risk to the herd and is
              reported openly in the annual letter.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="fund-usage-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Fund usage"
            title="A representative rupee, broken down."
            description="Programme costs dominate the budget. Fodder is the largest single line every month, followed by veterinary care and caretaker wages."
            id="fund-usage-heading"
          />
          <div className="content-grid">
            <FundUsageChart data={fundUsage} />
            <aside className="sticky-aside">
              <div className="sidebar-card">
                <h3>How we account for it</h3>
                <ul>
                  <li><ShieldCheck aria-hidden="true" /> Restricted funds tracked separately</li>
                  <li><ShieldCheck aria-hidden="true" /> Monthly bank reconciliation</li>
                  <li><ShieldCheck aria-hidden="true" /> Annual independent audit</li>
                  <li><ShieldCheck aria-hidden="true" /> Donor fund-flow statement on request</li>
                </ul>
              </div>
              <div className="sidebar-card sidebar-card--accent">
                <h3>What “94%” means</h3>
                <p>
                  It excludes rent-free land (not valued in cash), in-kind fodder and volunteer
                  time. It is a useful comparison, not a claim of moral superiority.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="reports-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Annual reports"
            title="The full record, year by year."
            description="Reports include programme outcomes, the veterinary summary, fund-flow statement and the auditor's note. PDF links are placeholders in this demo."
            id="reports-heading"
          />
          <div className="report-grid">
            {reports.map((report) => (
              <article className="report-card" key={report.year}>
                <div className="report-card__top">
                  <span className="report-card__year">{report.year}</span>
                  <span className="report-card__icon">
                    <FileText aria-hidden="true" />
                  </span>
                </div>
                <h3>{report.title}</h3>
                <p>{report.description}</p>
                <div className="report-highlight">
                  {report.highlights.map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>
                <div className="report-card__meta">
                  <span>{report.fileSize}</span>
                  <a className="report-card__link" href={report.href} download>
                    Download
                    <Download aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="form__note" style={{ marginBlockStart: "1rem" }}>
            The linked PDFs are placeholder report covers included with this project. Replace them
            with the trust&apos;s audited annual reports before publishing.
          </p>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="policies-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Financial policy"
            title="How we handle the hard decisions."
            description="Four principles that guide spending when income is short or a donor restriction is involved."
            id="policies-heading"
          />
          <div className="policy-grid">
            {fundPolicy.map((policy) => (
              <article className="policy-card" key={policy.title}>
                <h3>{policy.title}</h3>
                <p>{policy.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="certificates-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Registrations & certificates"
            title="The paperwork behind the gate."
            description="This demo uses placeholder registration numbers. In production, each card would open a scanned certificate with the registration authority, date and legal name."
            id="certificates-heading"
          />
          <div className="certificate-strip">
            {certificates.map((certificate) => (
              <div className="certificate-card" key={certificate.label}>
                <div className="certificate-card__icon">
                  <Landmark aria-hidden="true" />
                </div>
                <div>
                  <h3>{certificate.label}</h3>
                  <p>{certificate.number}</p>
                  <span>{certificate.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="fund-faq-heading">
        <div className="container container--narrow">
          <SectionHeading
            eyebrow="Questions about funds"
            title="The answers we owe you."
            description="If you need more detail than this page provides, write to us. A donor has every right to ask."
            id="fund-faq-heading"
            align="center"
          />
          <Accordion
            items={transparencyFaqs.map((faq) => ({
              id: faq.id,
              question: faq.question,
              answer: faq.answer,
            }))}
          />
          <div className="surface-panel" style={{ marginBlockStart: "1.5rem", textAlign: "center" }}>
            <h3 style={{ fontSize: "1.4rem", marginBlockEnd: "0.4rem" }}>Need a specific statement?</h3>
            <p className="lede" style={{ fontSize: "0.85rem", marginInline: "auto", marginBlockEnd: "0.9rem" }}>
              Email our treasurer for a fund-flow statement covering any period. We aim to reply
              within five working days.
            </p>
            <Link href="/contact" className="btn btn--primary btn--sm">
              Contact the team <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}