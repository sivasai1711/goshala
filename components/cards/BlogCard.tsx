import { ArrowRight, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/site";
import type { Post } from "@/types";

interface BlogCardProps {
  post: Post;
  priority?: boolean;
}

export function BlogCard({ post, priority = false }: BlogCardProps) {
  return (
    <article className="card blog-card">
      <div className="card__media blog-card__media">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={priority}
          placeholder={post.image.blurDataURL ? "blur" : "empty"}
          blurDataURL={post.image.blurDataURL}
        />
        <span className="tag tag--white blog-card__category">{post.category}</span>
      </div>
      <div className="card__body blog-card__body">
        <div className="blog-card__meta">
          <span>{formatDate(post.date)}</span>
          <span aria-hidden="true">·</span>
          <span>
            <Clock aria-hidden="true" /> {post.readTime}
          </span>
        </div>
        <h3 className="blog-card__title">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="blog-card__excerpt">{post.excerpt}</p>
        <div className="blog-card__footer">
          <span>{post.author}</span>
          <Link href={`/blog/${post.slug}`} className="blog-card__read">
            Read story
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}