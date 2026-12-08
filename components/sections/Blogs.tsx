import Link from "next/link";
import Icon from "../Icon";
import { BlogGrid } from "../BlogCard";
import { Container, SectionHeading } from "../ui";
import { blogs } from "@/lib/blogs";

/** Home page teaser: the latest posts as cards, with a link to the full blog listing. */
export default function Blogs() {
  const latest = blogs.slice(0, 3);
  if (!latest.length) return null;

  return (
    <section id="blogs" aria-labelledby="blogs-title" className="bg-cream pb-20 sm:pb-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Our Blogs" lead="Guides & insights for" id="blogs-title" title={<span className="italic">Homebuyers</span>} />
          <Link
            href="/blogs"
            data-reveal
            className="inline-flex items-center gap-2 self-start rounded-full border border-plum-700/30 px-6 py-3 text-sm font-semibold text-plum-700 transition hover:bg-plum-700 hover:text-white lg:self-auto"
          >
            View All Blogs <Icon name="arrow" />
          </Link>
        </div>
        <div className="mt-12 sm:mt-14">
          <BlogGrid posts={latest} />
        </div>
      </Container>
    </section>
  );
}
