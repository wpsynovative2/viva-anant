import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogGrid } from "@/components/BlogCard";
import EnquiryButton from "@/components/EnquiryButton";
import EnquiryForm from "@/components/EnquiryForm";
import Icon from "@/components/Icon";
import { LdScript } from "@/components/JsonLd";
import RevealObserver from "@/components/RevealObserver";
import { Container, Swash } from "@/components/ui";
import {
  blogFaqs,
  blogHref,
  blogs,
  formatBlogDate,
  getBlog,
  readingMinutes,
  type BlogBlock,
  type BlogPost,
} from "@/lib/blogs";
import { site } from "@/lib/site";

// Only the posts in lib/blogs.ts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const post = getBlog((await params).slug);
  if (!post) return {};
  const url = blogHref(post.slug);
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url,
      siteName: site.name,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.developer],
      images: [{ url: post.image, alt: post.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [post.image] },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blogs/[slug]">) {
  const post = getBlog((await params).slug);
  if (!post) notFound();

  const more = blogs.filter((b) => b.slug !== post.slug).slice(0, 3);

  return (
    <>
      <LdScript data={structuredData(post)} />

      <section className="bg-brand-gradient relative overflow-hidden pb-14 pt-36 text-white sm:pb-20 sm:pt-44">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs text-white/60">
              <li>
                <Link href="/" className="transition hover:text-blush-300">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blogs" className="transition hover:text-blush-300">
                  Blogs
                </Link>
              </li>
              <li aria-hidden="true" className="hidden sm:block">
                /
              </li>
              <li aria-current="page" className="hidden max-w-xs truncate text-white/85 sm:block">
                {post.title}
              </li>
            </ol>
          </nav>
          <p className="eyebrow mt-8 flex items-center gap-3 text-blush-300">
            <span className="h-px w-8 bg-blush-300" /> {post.category}
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">{post.title}</h1>
          <Swash className="mt-5 h-5 w-40 text-blush-300" />
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/70">
            <span>By {site.developer}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{readingMinutes(post)} min read</span>
          </p>
        </Container>
      </section>

      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_25rem] xl:gap-16">
        <article className="min-w-0">
          <figure className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-plum-100 shadow-xl shadow-plum-900/10">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              preload
              sizes="(min-width: 1280px) 52rem, (min-width: 1024px) 60vw, 95vw"
              className="object-cover"
            />
          </figure>

          <nav aria-labelledby="toc-title" className="mt-10 rounded-3xl border border-plum-100 bg-white p-6 sm:p-7">
            <p id="toc-title" className="eyebrow text-plum-500">
              In this article
            </p>
            <ol className="mt-4 grid gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2">
              {post.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex gap-3 text-ink/70 transition hover:text-plum-700">
                    <span className="w-6 shrink-0 font-semibold text-plum-400">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 space-y-12 text-[15px] leading-relaxed text-ink/80 sm:text-base [&_strong]:font-semibold [&_strong]:text-ink">
            {post.sections.map((s) => {
              const body = (
                <>
                  <h2 id={`${s.id}-h`} className="font-display mb-5 text-2xl leading-snug text-plum-800 sm:text-3xl">
                    {s.title}
                  </h2>
                  <div className="space-y-4">
                    {s.blocks.map((b, i) => (
                      <Block key={i} block={b} />
                    ))}
                  </div>
                </>
              );
              return s.highlight ? (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="bg-bokeh scroll-mt-32 rounded-[2rem] p-7 sm:p-10">
                  {body}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <EnquiryButton source={`Blog: ${post.slug}`} title="Book a Site Visit">
                      Book a Site Visit <Icon name="arrow" />
                    </EnquiryButton>
                    <Link
                      href="/#overview"
                      className="inline-flex items-center gap-2 rounded-full border border-plum-700/30 px-6 py-3 text-sm font-semibold text-plum-700 transition hover:bg-plum-700 hover:text-white"
                    >
                      Explore {site.name}
                    </Link>
                  </div>
                </section>
              ) : (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-32">
                  {body}
                </section>
              );
            })}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-plum-100 pt-8">
            <Link href="/blogs" className="inline-flex items-center gap-2 text-sm font-semibold text-plum-700 transition hover:text-plum-500">
              <Icon name="arrow" className="rotate-180" /> All Blogs
            </Link>
            <p className="text-xs text-ink/50">MahaRERA Reg. No. {site.rera}</p>
          </div>
        </article>

        {/* Sticky enquiry form beside the article on large screens; below it on smaller ones. */}
        <aside aria-labelledby="blog-enquiry-title" className="lg:sticky lg:top-24 lg:self-start">
          {/* On short screens the card scrolls inside itself so the submit button stays reachable. */}
          <div className="rounded-[2rem] border border-plum-100 bg-white p-6 shadow-xl shadow-plum-900/5 sm:p-8 lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto lg:overscroll-contain lg:p-6 xl:p-7">
            <p className="eyebrow text-plum-500">Enquire Now</p>
            <h2 id="blog-enquiry-title" className="font-display mt-2 text-3xl leading-tight text-plum-800 lg:text-2xl xl:text-[1.7rem]">
              Register Your Interest
            </h2>
            <p className="mb-5 mt-1.5 text-sm text-ink/65">Our relationship manager will call you back shortly.</p>
            <EnquiryForm source={`Blog: ${post.slug}`} compact />
          </div>
        </aside>
      </Container>

      {more.length > 0 && (
        <section aria-labelledby="more-blogs-title" className="pb-20 sm:pb-28">
          <Container>
            <h2 id="more-blogs-title" className="font-display text-3xl text-plum-800 sm:text-4xl">
              More from our <span className="italic text-plum-600">blog</span>
            </h2>
            <div className="mt-8">
              <BlogGrid posts={more} />
            </div>
          </Container>
        </section>
      )}

      <RevealObserver />
    </>
  );
}

/** Text with **bold** spans. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
      )}
    </>
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <Rich text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="space-y-3 rounded-3xl border border-plum-100 bg-white p-6 sm:p-7">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-plum-400" />
              <span>
                <Rich text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "faq":
      return (
        <div className="space-y-3">
          {block.items.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group rounded-3xl border border-plum-100 bg-white px-6 py-5 transition open:shadow-lg open:shadow-plum-900/5 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <h3 className="font-semibold text-plum-800">{f.q}</h3>
                <Icon name="chevron" className="shrink-0 text-xl text-plum-500 transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-ink/70">{f.a}</p>
            </details>
          ))}
        </div>
      );
  }
}

function structuredData(post: BlogPost) {
  const url = `${site.url}${blogHref(post.slug)}`;
  const org = {
    "@type": "Organization",
    name: site.developer,
    url: site.url,
    logo: { "@type": "ImageObject", url: `${site.url}/icons/icon-512.png` },
  };
  const faqs = blogFaqs(post);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.excerpt,
        image: `${site.url}${post.image}`,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        author: org,
        publisher: org,
        articleSection: post.category,
        keywords: post.keywords.join(", "),
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blogs", item: `${site.url}/blogs` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
}
