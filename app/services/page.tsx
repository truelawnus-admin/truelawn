import Link from "next/link";
import type { Metadata } from "next";
import { business, services } from "@/lib/business";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Lawn mowing, edging, yard cleanup, and pressure washing services from True Lawn, serving Birmingham, AL and surrounding areas.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-extrabold text-brand-dark">Our Services</h1>
      <p className="mt-3 max-w-2xl text-black/60">
        Every job starts with a free estimate, and every job is backed by our
        guarantee: {business.guarantee.toLowerCase()}
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group rounded-lg border border-black/10 p-6 hover:border-brand-green hover:shadow-md transition"
          >
            <h2 className="text-xl font-bold text-brand-dark group-hover:text-brand-green">
              {service.name}
            </h2>
            <p className="mt-2 text-black/60">{service.description}</p>
          </Link>
        ))}
      </div>

      <div className="mt-12 rounded-xl bg-black/[.03] p-8 text-center">
        <h2 className="text-2xl font-bold text-brand-dark">
          Don&apos;t see what you need?
        </h2>
        <p className="mt-2 text-black/60">
          Give us a call — we handle most property maintenance requests.
        </p>
        <a
          href={business.phoneHref}
          className="mt-4 inline-block rounded-md bg-brand-green px-6 py-3 font-bold text-white"
        >
          Call {business.phone}
        </a>
      </div>
    </div>
  );
}
