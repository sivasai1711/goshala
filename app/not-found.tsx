import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import { CowDoodle } from "@/components/ui/CowDoodle";

export default function NotFound() {
  return (
    <section className="status-page">
      <div className="container status-page__inner">
        <CowDoodle className="cow-doodle" />
        <p className="status-page__code" aria-hidden="true">
          404
        </p>
        <p className="eyebrow">Page not found</p>
        <h1>This cow has wandered off the map.</h1>
        <p>
          The page you are looking for may have been moved, renamed, or never existed. The herd is
          still exactly where it should be — and there is plenty to see.
        </p>
        <div className="status-actions">
          <Link href="/" className="btn btn--primary">
            <ArrowLeft aria-hidden="true" />
            Back to the goshala
          </Link>
          <Link href="/cows" className="btn btn--secondary">
            <Heart aria-hidden="true" />
            Meet the cows
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <p className="form__note">
          Looking for something specific? <Link href="/contact" className="link-inline">Contact the team</Link> or try the{" "}
          <Link href="/faq" className="link-inline">FAQs</Link>.
        </p>
      </div>
    </section>
  );
}