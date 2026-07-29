import Link from "next/link";
import type { Metadata } from "next";
import { business, serviceAreas, slugifyCity } from "@/lib/business";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "True Lawn serves Birmingham, Hoover, Hueytown, Bessemer, Mountain Brook, and surrounding Jefferson County, AL communities.",
  alternates: { canonical: "/areas" },
};

export default function AreasPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-extrabold text-brand-dark">
        Areas We Serve
      </h1>
      <p className="mt-3 max-w-2xl text-black/60">
        We serve residential, commercial, and HOA properties
        {business.serviceRadiusNote ? ` ${business.serviceRadiusNote}` : ""}.
        Don&apos;t see your town? Call us — we may still be able to help.
      </p>

      <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
        {serviceAreas.map((city) => (
          <li key={city}>
            <Link
              href={`/areas/${slugifyCity(city)}`}
              className="block rounded-lg border border-black/10 px-4 py-6 text-center font-semibold text-brand-dark hover:border-brand-green hover:text-brand-green transition"
            >
              {city}, AL
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-12 text-center">
        <a
          href={business.phoneHref}
          className="inline-block rounded-md bg-brand-green px-6 py-3 font-bold text-white"
        >
          Call {business.phone}
        </a>
      </div>
    </div>
  );
}
