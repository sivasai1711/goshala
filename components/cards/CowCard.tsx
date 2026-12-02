import { ArrowRight, HeartHandshake, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatINR } from "@/lib/site";
import type { Cow } from "@/types";

interface CowCardProps {
  cow: Cow;
  priority?: boolean;
}

function healthTagClass(health: Cow["healthStatus"]): string {
  if (health === "Healthy") return "tag";
  if (health === "Recovering") return "tag tag--saffron";
  return "tag tag--brown";
}

export function CowCard({ cow, priority = false }: CowCardProps) {
  return (
    <article className="card cow-card">
      <div className="card__media cow-card__media">
        <Image
          src={cow.images[0]?.src ?? ""}
          alt={cow.images[0]?.alt ?? `${cow.name}, a rescued cow at the goshala`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          placeholder={cow.images[0]?.blurDataURL ? "blur" : "empty"}
          blurDataURL={cow.images[0]?.blurDataURL}
        />
        <div className="cow-card__badges">
          <span className={healthTagClass(cow.healthStatus)}>{cow.healthStatus}</span>
          <span className="tag tag--white">{cow.adoptionStatus}</span>
        </div>
      </div>

      <div className="card__body cow-card__body">
        <div className="cow-card__head">
          <div>
            <h3 className="cow-card__name">
              <Link href={`/cows/${cow.slug}`}>{cow.name}</Link>
            </h3>
            <p className="cow-card__breed">
              {cow.breed} · {cow.gender}
            </p>
          </div>
          <span className="cow-card__age">{cow.ageLabel}</span>
        </div>

        <p className="cow-card__caption">{cow.story}</p>

        <div className="cow-card__meta">
          <div className="cow-card__cost">
            <strong>{formatINR(cow.monthlyCareCost)}</strong>
            per month for complete care
          </div>
          <span className="card__meta">
            <MapPin aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem" }} />
            Goshala
          </span>
        </div>

        <div className="card__footer">
          <Link href={`/cows/${cow.slug}`} className="icon-link">
            Meet {cow.name}
            <ArrowRight aria-hidden="true" style={{ width: "0.9rem", height: "0.9rem" }} />
          </Link>
          <Link href={`/adopt?cow=${cow.slug}`} className="btn btn--primary btn--sm">
            <HeartHandshake aria-hidden="true" />
            Adopt me
          </Link>
        </div>
      </div>
    </article>
  );
}