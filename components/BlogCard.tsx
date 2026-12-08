import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { blogHref, formatBlogDate, readingMinutes, type BlogPost } from "@/lib/blogs";

/** Blog post card. The whole card is clickable through the title link; `featured` lays it out wide. */
export default function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <article
      className={`group relative flex h-full overflow-hidden rounded-[2rem] border border-plum-100 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-plum-900/10 ${
        featured ? "flex-col lg:grid lg:grid-cols-[1.15fr_1fr]" : "flex-col"
      }`}
    >
      <div className={`relative overflow-hidden bg-plum-100 ${featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[24rem]" : "aspect-[16/10]"}`}>
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes={featured ? "(min-width: 1024px) 55vw, 95vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 95vw"}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-plum-700 backdrop-blur">
          {post.category}
        </span>
      </div>

      <div className={`flex flex-1 flex-col ${featured ? "p-6 sm:p-10 lg:justify-center lg:p-12" : "p-6 sm:p-7"}`}>
        <p className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-ink/55">
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingMinutes(post)} min read</span>
        </p>
        <h3
          className={`font-display mt-3 leading-snug text-plum-800 transition group-hover:text-plum-600 ${
            featured ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl"
          }`}
        >
          <Link href={blogHref(post.slug)} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h3>
        <p className={`mt-3 leading-relaxed text-ink/70 ${featured ? "sm:text-[17px]" : "line-clamp-3 text-sm"}`}>{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-plum-700">
          Read Article
          <Icon name="arrow" className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}

/** Lays out posts as cards: a single post spans the row, otherwise a responsive grid. */
export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 1) {
    return (
      <div data-reveal>
        <BlogCard post={posts[0]} featured />
      </div>
    );
  }
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 ${posts.length >= 3 ? "lg:grid-cols-3" : ""}`}>
      {posts.map((post, i) => (
        <li key={post.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 90}ms` }}>
          <BlogCard post={post} />
        </li>
      ))}
    </ul>
  );
}
