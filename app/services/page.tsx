import Link from "next/link";
import type { Metadata } from "next";
import { business, services } from "@/lib/business";

export const metadata: Metadata = {
  title: "Lawn Care, Landscaping & Hardscaping Services",
  description:
    "Explore True Lawn's full range of services, including lawn maintenance, landscaping, hardscaping, pressure washing, gutter cleaning, and seasonal cleanup, serving Birmingham, AL and the surrounding area.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-brand-dark">
          Our Services
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-black/60">
          Every job starts with a free estimate, and every job is backed by
          our guarantee: {business.guarantee.toLowerCase()}
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group rounded-lg border border-black/10 p-6 hover:border-brand-sage hover:shadow-md transition"
          >
            <h2 className="text-xl font-bold text-brand-dark group-hover:text-brand-sage">
              {service.name}
            </h2>
            <p className="mt-2 text-black/60">{service.description}</p>
          </Link>
        ))}
      </div>

      <div className="mt-12 rounded-xl bg-black/[.03] p-8 text-center">
        <h2 className="text-2xl font-bold text-brand-dark">
          Don&apos;t See What You Need?
        </h2>
        <p className="mt-2 text-black/60">
          Give us a call. We handle most residential and commercial property
          maintenance requests, even ones not listed here.
        </p>
        <a
          href={business.phoneHref}
          className="mt-4 inline-block rounded-md bg-brand-sage px-6 py-3 font-bold text-white"
        >
          Call {business.phone}
        </a>
      </div>
    </div>
  );
}
