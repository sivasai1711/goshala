"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BlogCard } from "@/components/cards/BlogCard";
import { postCategories } from "@/data/posts";
import { formatDate } from "@/lib/site";
import type { Post } from "@/types";

interface BlogExplorerProps {
  posts: Post[];
}

export function BlogExplorer({ posts }: BlogExplorerProps) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        normalized.length === 0 ||
        [post.title, post.excerpt, post.author, post.category].join(" ").toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [category, posts, query]);

  const showFeatured = category === "All" && query.trim() === "" && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : undefined;
  const remaining = showFeatured ? filtered.slice(1) : filtered;
  const hasFilters = category !== "All" || query.trim() !== "";

  return (
    <>
      {featured ? (
        <article className="featured-post">
          <Image
            className="featured-post__image"
            src={featured.image.src}
            alt={featured.image.alt}
            fill
            sizes="100vw"
            priority
            placeholder={featured.image.blurDataURL ? "blur" : "empty"}
            blurDataURL={featured.image.blurDataURL}
          />
          <div className="featured-post__body">
            <p className="eyebrow">{featured.category} · Featured</p>
            <h2>
              <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
            </h2>
            <p>{featured.excerpt}</p>
            <div className="article-meta" style={{ marginBlock: "1rem", color: "var(--cream)" }}>
              <span>{formatDate(featured.date)}</span>
              <span>{featured.readTime}</span>
              <span>{featured.author}</span>
            </div>
            <Link href={`/blog/${featured.slug}`} className="btn btn--cream btn--sm">
              Read the featured story
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </article>
      ) : null}

      <div className="blog-toolbar">
        <div className="search-field">
          <label className="filter-label" htmlFor="blog-search">
            Search stories
          </label>
          <Search className="search-field__icon" aria-hidden="true" />
          <input
            id="blog-search"
            type="search"
            className="input"
            placeholder="Search by title, author or topic"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="filter-chips" style={{ marginBlockEnd: 0 }} role="group" aria-label="Filter stories by category">
          {postCategories.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip${category === item ? " is-active" : ""}`}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="results-row">
        <p>
          <strong>{filtered.length}</strong> {filtered.length === 1 ? "story" : "stories"} found
        </p>
        {hasFilters ? (
          <button
            type="button"
            className="icon-link"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            <X aria-hidden="true" style={{ width: "0.8rem", height: "0.8rem" }} />
            Clear search
          </button>
        ) : null}
      </div>

      {remaining.length > 0 ? (
        <div className="card-grid card-grid--3">
          {remaining.map((post, index) => (
            <BlogCard key={post.slug} post={post} priority={index === 0} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <Search aria-hidden="true" />
          <h3>No stories found</h3>
          <p>Try a broader search term, or browse all stories. There is plenty happening at the goshala.</p>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            Show all stories
          </button>
        </div>
      ) : null}
    </>
  );
}