// Blog posts. Each post is plain data so the listing, the article page, the home section, the sitemap and the
// structured data all read from one place. In text, **double asterisks** mark bold words (as in the source docs).

export type BlogFaq = { q: string; a: string };

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "faq"; items: BlogFaq[] };

/** `highlight` shows the section as a callout with a site-visit button (for the project pitch). */
export type BlogSection = { id: string; title: string; blocks: BlogBlock[]; highlight?: boolean };

export type BlogPost = {
  slug: string;
  title: string;
  /** Card summary, also used as the meta description. */
  excerpt: string;
  category: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  updated?: string;
  image: string;
  imageAlt: string;
  keywords: string[];
  sections: BlogSection[];
};

const posts: BlogPost[] = [
  {
    slug: "virar-west-smart-choice-for-first-time-homebuyers",
    title: "Why Virar West Is a Smart Choice for First-Time Homebuyers",
    excerpt:
      "Railway connectivity, everyday conveniences and 1, 2 & 3 BHK options: why Virar West is a practical place to buy your first home.",
    category: "Homebuying Guide",
    date: "2026-12-08",
    image: "/images/family-living-room.webp",
    imageAlt: "A family relaxing together in the living room of their new home",
    keywords: [
      "Flats in Virar West",
      "1 BHK Virar West",
      "First home Virar",
      "Buying a flat in Virar West",
      "Homes near Virar station",
      "Affordable homes in Virar West",
      "Residential property in Virar",
      "Viva Anant Virar West",
    ],
    sections: [
      {
        id: "introduction",
        title: "Introduction",
        blocks: [
          {
            type: "p",
            text: "Buying your first home is an important milestone. It is not just about moving out of a rented apartment; it is about finding a place that offers convenience, comfort and value for your money. For many first-time homebuyers exploring Mumbai's extended suburbs, Virar West is emerging as a practical residential choice.",
          },
          {
            type: "p",
            text: "With railway connectivity, access to everyday essentials and a range of residential options, the locality offers a balance that matters to growing families. Whether you are considering a **1 BHK in Virar West** or exploring larger configurations for your family, choosing the right location can make a significant difference to your everyday life.",
          },
        ],
      },
      {
        id: "location-and-connectivity",
        title: "Location & Connectivity: Why Virar West Makes Everyday Travel Easier",
        blocks: [
          {
            type: "p",
            text: "For homebuyers who travel regularly, proximity to the railway station is an important consideration. A home located closer to the station can help reduce the time spent commuting to and from work, making daily schedules more manageable.",
          },
          {
            type: "p",
            text: "Virar West offers access to Virar railway station, connecting residents to Mumbai and other parts of the Mumbai Metropolitan Region through the suburban railway network.",
          },
          {
            type: "p",
            text: "When comparing **flats in Virar West**, it is worth looking beyond the distance from the station. Consider how easily you can reach your home after a long workday, whether essential services are accessible and how convenient the surrounding neighbourhood is.",
          },
          {
            type: "p",
            text: "For first-time buyers, these everyday advantages can be just as important as the price of the property.",
          },
        ],
      },
      {
        id: "everyday-conveniences",
        title: "Everyday Conveniences That Make Virar West Family-Friendly",
        blocks: [
          {
            type: "p",
            text: "A good residential location should make everyday life easier. Access to supermarkets, schools, healthcare facilities and dining options helps families manage their routines without travelling long distances for every requirement.",
          },
          { type: "p", text: "Virar West offers access to several everyday conveniences, including:" },
          {
            type: "list",
            items: [
              "**Shopping:** D-Mart for regular household shopping and daily essentials.",
              "**Education:** Schools in the surrounding area for children's educational needs.",
              "**Healthcare:** Global Hospital and other healthcare facilities nearby.",
              "**Dining:** Restaurants and dining options for family outings and casual meals.",
            ],
          },
          {
            type: "p",
            text: "For families moving from rented accommodation, having these conveniences within reach can make settling into a new home more comfortable.",
          },
        ],
      },
      {
        id: "choosing-the-right-home",
        title: "Choosing the Right Home: Why Virar West Appeals to First-Time Buyers",
        blocks: [
          {
            type: "p",
            text: "The first home you purchase should suit your present requirements while offering enough flexibility for the years ahead. This is why configuration, usable space, connectivity and the surrounding lifestyle deserve careful consideration.",
          },
          {
            type: "p",
            text: "A **1 BHK in Virar West** can be a suitable starting point for individuals, couples and smaller families looking to own their first home. Buyers with growing families or plans for more space can also explore 2 BHK and 3 BHK configurations.",
          },
          {
            type: "p",
            text: "Instead of choosing a home based only on its initial price, compare the overall value it offers. Consider the location, travel convenience, surrounding infrastructure and lifestyle features before making your decision.",
          },
        ],
      },
      {
        id: "viva-anant",
        title: "Viva Anant: A Residential Choice in Y K Nagar, Virar West",
        highlight: true,
        blocks: [
          {
            type: "p",
            text: "For homebuyers exploring **flats in Virar West**, Viva Anant by Viva Group offers 1, 2 and 3 BHK homes in Y K Nagar, approximately 6 minutes from Virar railway station. With 5 ft balcony decks and a rooftop deck featuring 16+ lifestyle amenities, it offers a blend of connectivity, space and lifestyle for first-time buyers and growing families.",
          },
        ],
      },
      {
        id: "faqs",
        title: "Frequently Asked Questions",
        blocks: [
          {
            type: "faq",
            items: [
              {
                q: "Is Virar West a good location for first-time homebuyers?",
                a: "Virar West can be a practical choice for first-time homebuyers looking for railway connectivity, access to everyday conveniences and a range of residential configurations. Buyers should compare individual projects based on their commute, budget and family requirements.",
              },
              {
                q: "Is buying a 1 BHK in Virar West a good option?",
                a: "A 1 BHK in Virar West can be suitable for individuals, couples and smaller families planning to purchase their first home. The right choice depends on your budget, space requirements and plans.",
              },
              {
                q: "How far is Viva Anant from Virar railway station?",
                a: "Viva Anant, located in Y K Nagar, Virar West, is approximately 6 minutes from Virar railway station.",
              },
              {
                q: "What configurations are available at Viva Anant?",
                a: "Viva Anant by Viva Group offers 1, 2 and 3 BHK homes, along with 5 ft balcony decks and a rooftop deck featuring 16+ lifestyle amenities.",
              },
            ],
          },
        ],
      },
      {
        id: "conclusion",
        title: "Conclusion",
        blocks: [
          {
            type: "p",
            text: "Choosing your first home involves more than finding a property within your budget. The right location should support your daily commute, provide access to essential conveniences and offer a comfortable environment for your family.",
          },
          {
            type: "p",
            text: "Virar West brings these considerations together, making it a location worth exploring for first-time homebuyers.",
          },
          {
            type: "p",
            text: "If you are searching for **flats in Virar West**, discover Viva Anant by Viva Group in Y K Nagar. Explore its 1, 2 and 3 BHK homes and find a residential option that fits your family's needs.",
          },
        ],
      },
    ],
  },
];

/** All posts, newest first. */
export const blogs: BlogPost[] = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const getBlog = (slug: string) => blogs.find((b) => b.slug === slug);

export const blogHref = (slug: string) => `/blogs/${slug}`;

/** Removes the **bold** markers, for meta tags and structured data. */
export const plainText = (text: string) => text.replace(/\*\*/g, "");

export function blogFaqs(post: BlogPost): BlogFaq[] {
  return post.sections.flatMap((s) => s.blocks.flatMap((b) => (b.type === "faq" ? b.items : [])));
}

export function readingMinutes(post: BlogPost) {
  const text = post.sections
    .flatMap((s) => [
      s.title,
      ...s.blocks.flatMap((b) => (b.type === "p" ? [b.text] : b.type === "list" ? b.items : b.items.flatMap((f) => [f.q, f.a]))),
    ])
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export function formatBlogDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
