import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import type { LegalSection } from "@/types";

interface LegalDocumentProps {
  updated: string;
  sections: LegalSection[];
  current: "privacy" | "terms" | "refund";
}

const legalLinks = [
  { id: "privacy", label: "Privacy policy", href: "/privacy-policy" },
  { id: "terms", label: "Terms of use", href: "/terms" },
  { id: "refund", label: "Refund policy", href: "/refund-policy" },
] as const;

export function LegalDocument({ updated, sections, current }: LegalDocumentProps) {
  return (
    <section className="legal-page">
      <div className="container legal-layout">
        <nav className="legal-nav" aria-label="Legal pages">
          {legalLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              aria-current={current === link.id ? "page" : undefined}
              style={current === link.id ? { color: "var(--green-900)", fontWeight: 650, background: "var(--cream-soft)" } : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact">Contact</Link>
        </nav>

        <article className="prose">
          <div className="legal-notice">
            <strong>Placeholder legal content.</strong> This is a frontend demonstration. These
            terms must be reviewed by qualified Indian counsel and adapted to the trust&apos;s
            actual registration, payment and data practices before launch. Last updated: {updated}.
          </div>

          {sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 50)}>{paragraph}</p>
              ))}
            </section>
          ))}

          <div className="surface-panel" style={{ marginBlockStart: "2rem" }}>
            <p className="eyebrow">Questions?</p>
            <h2 style={{ fontSize: "1.7rem", marginBlockEnd: "0.5rem" }}>Talk to a real person.</h2>
            <p style={{ color: "var(--muted)", fontSize: "0.88rem", marginBlockEnd: "1rem" }}>
              For a privacy request, donation receipt or legal query, email the trust. We aim to
              acknowledge all written requests within three working days.
            </p>
            <div className="hero__actions" style={{ marginBlockStart: 0 }}>
              <Link href="/contact" className="btn btn--primary">
                <Mail aria-hidden="true" />
                Contact the team
              </Link>
              <Link href="/faq" className="btn btn--secondary">
                Read the FAQs
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}