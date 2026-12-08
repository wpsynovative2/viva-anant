import type { Metadata } from "next";
import Link from "next/link";
import { BlogGrid } from "@/components/BlogCard";
import EnquiryButton from "@/components/EnquiryButton";
import Icon from "@/components/Icon";
import { LdScript } from "@/components/JsonLd";
import RevealObserver from "@/components/RevealObserver";
import { Container, Swash } from "@/components/ui";
import { blogHref, blogs, plainText } from "@/lib/blogs";
import { site } from "@/lib/site";

const title = "Blogs: Homebuying Guides & Virar West Insights";
const description =
  "Read the Viva Anant blog for practical guides on buying a home in Virar West: locality insights, connectivity, configurations and tips for first-time homebuyers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blogs" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/blogs",
    siteName: site.name,
    title: `${title} | ${site.name}`,
    description,
    images: blogs[0] ? [{ url: blogs[0].image, alt: blogs[0].imageAlt }] : undefined,
  },
  twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
};

export default function BlogsPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${site.url}/blogs#blog`,
        url: `${site.url}/blogs`,
        name: `${site.name} Blog`,
        description,
        inLanguage: "en-IN",
        publisher: { "@id": `${site.url}/#organization` },
        blogPost: blogs.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          description: plainText(post.excerpt),
          url: `${site.url}${blogHref(post.slug)}`,
          image: `${site.url}${post.image}`,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blogs", item: `${site.url}/blogs` },
        ],
      },
    ],
  };

  return (
    <>
      <LdScript data={ld} />

      <section className="bg-brand-gradient relative overflow-hidden pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs text-white/60">
              <li>
                <Link href="/" className="transition hover:text-blush-300">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/85">
                Blogs
              </li>
            </ol>
          </nav>
          <p className="eyebrow mt-8 flex items-center gap-3 text-blush-300">
            <span className="h-px w-8 bg-blush-300" /> {site.name} · {site.developer}
          </p>
          <h1 className="font-display mt-4 text-5xl font-semibold italic sm:text-7xl">Our Blogs</h1>
          <Swash className="mt-4 h-5 w-40 text-blush-300" />
          <p className="mt-6 max-w-2xl leading-relaxed text-white/75">
            Guides and insights for homebuyers: what to look for in a locality, how to choose the right configuration and
            why Virar West is worth a closer look.
          </p>
        </Container>
      </section>

      <Container className="py-16 sm:py-20">
        <h2 className="sr-only">All blog posts</h2>
        <BlogGrid posts={blogs} />

        <div
          data-reveal
          className="bg-brand-gradient mt-16 flex flex-col justify-between gap-5 rounded-[2rem] p-7 text-white sm:flex-row sm:items-center sm:p-10"
        >
          <div>
            <p className="font-display text-2xl sm:text-3xl">Looking for your first home in Virar West?</p>
            <p className="mt-2 text-sm text-white/70">Get the price sheet, floor plans and a guided site visit of {site.name}.</p>
          </div>
          <EnquiryButton source="Blogs Page" title="Book a Site Visit" variant="blush" className="shrink-0 self-start sm:self-auto">
            Book a Site Visit <Icon name="arrow" />
          </EnquiryButton>
        </div>
      </Container>

      <RevealObserver />
    </>
  );
}
