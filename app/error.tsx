"use client";

import { ArrowLeft, RotateCcw } from "lucide-react";
import Link from "next/link";
import { CowDoodle } from "@/components/ui/CowDoodle";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <section className="status-page">
      <div className="container status-page__inner">
        <CowDoodle className="cow-doodle" />
        <p className="eyebrow">Something went wrong</p>
        <h1>The herd got a little spooked.</h1>
        <p>
          An unexpected error interrupted this page. The cows are fine; the website server had a
          difficult moment. Try again, or head back to the gate.
        </p>
        <div className="status-actions">
          <button type="button" className="btn btn--primary" onClick={reset}>
            <RotateCcw aria-hidden="true" />
            Try again
          </button>
          <Link href="/" className="btn btn--secondary">
            <ArrowLeft aria-hidden="true" />
            Back home
          </Link>
        </div>
        <p className="form__note">
          If this keeps happening, please report it by{" "}
          <Link href="/contact" className="link-inline">contacting the team</Link>.
        </p>
      </div>
    </section>
  );
}