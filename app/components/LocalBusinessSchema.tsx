import { business, serviceAreas } from "@/lib/business";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: business.fullName,
    alternateName: business.name,
    description:
      "Professional lawn care, landscaping, hardscaping, and pressure washing services in the Greater Birmingham, Alabama area.",
    telephone: business.phoneHref.replace("tel:", ""),
    areaServed: serviceAreas.map((city) => ({
      "@type": "City",
      name: city,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Oak Grove",
      addressRegion: "AL",
      addressCountry: "US",
    },
    priceRange: "$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
