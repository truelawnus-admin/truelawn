import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { business, services, serviceAreas, slugifyCity } from "@/lib/business";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: `${service.name} in Birmingham, AL`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: business.fullName,
      telephone: business.phoneHref.replace("tel:", ""),
    },
    areaServed: serviceAreas.map((city) => ({ "@type": "City", name: city })),
    description: service.description,
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-sage">
          Service
        </p>
        <h1 className="mt-2 text-4xl font-extrabold text-brand-dark">
          {service.name}
        </h1>
        <p className="mt-4 text-lg text-black/70 max-w-2xl mx-auto">
          {service.description}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href={business.phoneHref}
          className="rounded-md bg-brand-sage px-6 py-3 font-bold text-white"
        >
          Call {business.phone}
        </a>
        <Link
          href="/contact"
          className="rounded-md border border-black/20 px-6 py-3 font-bold text-brand-dark hover:bg-black/[.03]"
        >
          Request a Free Quote
        </Link>
      </div>

      <div className="mt-12 rounded-xl bg-black/[.03] p-8 text-center">
        <h2 className="text-xl font-bold text-brand-dark">
          Available Across Jefferson County
        </h2>
        <p className="mt-2 text-black/60">
          We provide {service.name.toLowerCase()} in:
        </p>
        <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
          {serviceAreas.map((city) => (
            <li key={city}>
              <Link
                href={`/areas/${slugifyCity(city)}`}
                className="text-brand-stone hover:underline"
              >
                {city}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-8 text-sm text-black/50 text-center">
        ${business.minimumCharge} minimum. Free estimates. All work backed by
        our satisfaction guarantee.
      </p>
    </div>
  );
}
