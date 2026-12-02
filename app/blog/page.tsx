import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { posts } from "@/data/posts";
import { images } from "@/data/images";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Journal & News from the Goshala",
  description:
    "Honest stories about rescued cows, shelter routines, sustainability, panchagavya traditions and volunteering at Gau Seva Goshala.",
  path: "/blog",
  image: images.cowForest,
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal & news"
        title="Stories, not slogans."
        description="The wet mornings, the medical charts, the calf who finally learned what grass is for. This is where we write down the work."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}
        aside={
          <>
            <p className="tag">6 stories · updated monthly</p>
            <div className="page-hero__rule" />
            <p>
              Written mostly by the care team. No outsourced content, no invented miracles. If we
              do not know something, we say so.
            </p>
            <Link href="/contact" className="text-link">
              Suggest a topic <ArrowRight aria-hidden="true" />
            </Link>
          </>
        }
      />

      <section className="page-section" aria-label="Journal stories">
        <div className="container">
          <BlogExplorer posts={posts} />
        </div>
      </section>
    </>
  );
}