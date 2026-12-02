import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Heart, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/cards/BlogCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPost, posts, relatedPosts } from "@/data/posts";
import { formatDate, siteConfig } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Story not found" };
  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = relatedPosts(slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image.src,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: {
      "@type": "NGO",
      name: siteConfig.name,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/icon.svg` },
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <div className="container" style={{ paddingBlockStart: "1.5rem" }}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Journal", href: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <article className="article-shell">
        <header className="container">
          <div className="article-header">
            <div className="cluster">
              <span className="tag tag--saffron">{post.category}</span>
              <span className="tag tag--outline">The goshala journal</span>
            </div>
            <h1 className="article-title">{post.title}</h1>
            <p className="article-deck">{post.excerpt}</p>
            <div className="article-meta">
              <span>
                <UserRound aria-hidden="true" />
                {post.author}
              </span>
              <span>
                <CalendarDays aria-hidden="true" />
                {formatDate(post.date)}
              </span>
              <span>
                <Clock aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
          </div>
        </header>

        <div className="container">
          <div className="article-hero">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1100px"
              placeholder={post.image.blurDataURL ? "blur" : "empty"}
              blurDataURL={post.image.blurDataURL}
            />
          </div>
        </div>

        <div className="container">
          <div className="article-body">
            {post.sections.map((section, index) => (
              <section key={`${post.slug}-section-${index}`}>
                {section.heading ? <h2>{section.heading}</h2> : null}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
                {section.quote ? <blockquote>{section.quote}</blockquote> : null}
              </section>
            ))}
          </div>

          <footer className="article-footer">
            <p>
              Written by <strong style={{ color: "var(--charcoal)" }}>{post.author}</strong> · Published{" "}
              {formatDate(post.date)}
            </p>
            <Link href="/blog" className="text-link">
              <ArrowLeft aria-hidden="true" />
              Back to the journal
            </Link>
          </footer>

          <div className="article-cta">
            <p className="eyebrow" style={{ color: "var(--saffron-bright)" }}>Keep the work going</p>
            <h2>The story continues tomorrow morning.</h2>
            <p>
              Fodder, water, medicine and attention do not pause between posts. A small monthly
              gift keeps them going.
            </p>
            <div className="hero__actions" style={{ marginBlockStart: 0 }}>
              <Link href="/donate" className="btn btn--primary">
                <Heart aria-hidden="true" />
                Donate to the herd
              </Link>
              <Link href="/adopt" className="btn btn--cream">
                Adopt a cow
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <section className="section" aria-labelledby="related-stories-heading">
          <div className="container">
            <SectionHeading
              eyebrow="Keep reading"
              title="More from the journal."
              description="Every story starts with a real animal and the people who noticed."
              id="related-stories-heading"
              action={{ label: "All stories", href: "/blog" }}
            />
            <div className="card-grid card-grid--3">
              {related.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}