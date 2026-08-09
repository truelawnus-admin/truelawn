import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  business,
  serviceAreas,
  services,
  slugifyCity,
} from "@/lib/business";

export function generateStaticParams() {
  return serviceAreas.map((city) => ({ city: slugifyCity(city) }));
}

function getCity(slug: string) {
  return serviceAreas.find((city) => slugifyCity(city) === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCity(citySlug);
  if (!city) return {};

  return {
    title: `Lawn Care & Landscaping in ${city}, AL`,
    description: `True Lawn provides professional lawn care, landscaping, hardscaping, and pressure washing for homes and businesses in ${city}, AL. Free estimates, satisfaction guaranteed.`,
    alternates: { canonical: `/areas/${slugifyCity(city)}` },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: citySlug } = await params;
  const city = getCity(citySlug);
  if (!city) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-sage">
          Service Area
        </p>
        <h1 className="mt-2 text-4xl font-extrabold text-brand-dark">
          Lawn Care &amp; Landscaping in {city}, AL
        </h1>
        <p className="mt-4 text-lg text-black/70 max-w-2xl mx-auto">
          True Lawn has provided {business.yearsInBusiness}+ years of
          professional lawn care, landscaping, hardscaping, and pressure
          washing to homeowners, businesses, and HOAs in {city}. Every job
          starts with a free estimate and is backed by our guarantee:{" "}
          {business.guarantee.toLowerCase()}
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

      <div className="mt-12 text-center">
        <h2 className="text-xl font-bold text-brand-dark">
          Services Available in {city}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="rounded-lg border border-black/10 p-4 hover:border-brand-sage transition"
            >
              <h3 className="font-semibold text-brand-dark">
                {service.name}
              </h3>
              <p className="mt-1 text-sm text-black/60">
                {service.shortDescription}
              </p>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-xl bg-black/[.03] p-8 text-center">
        <h2 className="text-lg font-bold text-brand-dark">
          Also Serving Nearby
        </h2>
        <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm">
          {serviceAreas
            .filter((c) => c !== city)
            .map((c) => (
              <li key={c}>
                <Link
                  href={`/areas/${slugifyCity(c)}`}
                  className="text-brand-stone hover:underline"
                >
                  {c}
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
