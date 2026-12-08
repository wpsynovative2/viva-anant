import { amenities, configurations, faqs, moreAmenities } from "@/lib/content";
import { site } from "@/lib/site";

/** Structured data for rich results: Organization, WebSite, WebPage, ApartmentComplex, FAQPage. */
export default function JsonLd() {
  const url = site.url;
  const address = {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "RealEstateAgent"],
        "@id": `${url}/#organization`,
        name: site.developer,
        url,
        logo: `${url}/icons/icon-512.png`,
        image: `${url}/images/building-sunset-view.webp`,
        telephone: site.phoneE164,
        email: site.email,
        address,
        areaServed: ["Virar", "Vasai-Virar", "Palghar", "Mumbai Metropolitan Region"],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phoneE164,
          email: site.email,
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Marathi"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: `${site.name} | 1, 2 & 3 BHK Flats in Virar West`,
        description: site.description,
        isPartOf: { "@id": `${url}/#website` },
        about: { "@id": `${url}/#residence` },
        primaryImageOfPage: `${url}/images/building-sunset-view.webp`,
        inLanguage: "en-IN",
      },
      {
        "@type": "ApartmentComplex",
        "@id": `${url}/#residence`,
        name: site.name,
        description: site.description,
        url,
        telephone: site.phoneE164,
        email: site.email,
        address,
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`,
        image: [
          `${url}/images/building-sunset-view.webp`,
          `${url}/images/building-road-view-night.webp`,
          `${url}/images/rooftop-amenities-aerial-view.webp`,
          `${url}/images/entrance-lobby-reception.webp`,
        ],
        amenityFeature: [...amenities.map((a) => a.title), ...moreAmenities].map((name) => ({
          "@type": "LocationFeatureSpecification",
          name,
          value: true,
        })),
        containsPlace: configurations.map((c) => ({
          "@type": "Apartment",
          name: `${site.name} ${c.type}`,
          numberOfRooms: parseInt(c.type, 10) + 1,
          numberOfBedrooms: parseInt(c.type, 10),
          description: c.blurb,
        })),
        identifier: { "@type": "PropertyValue", name: "MahaRERA Registration No.", value: site.rera },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return <LdScript data={graph} />;
}

/** Renders any schema.org object as a JSON-LD script tag (with `<` escaped). */
export function LdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
