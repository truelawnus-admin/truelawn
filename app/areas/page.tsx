import Link from "next/link";
import type { Metadata } from "next";
import { business, serviceAreas, slugifyCity } from "@/lib/business";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "True Lawn serves Birmingham, Hoover, Homewood, Vestavia Hills, Alabaster, Helena, Pelham, and surrounding Central Alabama communities.",
  alternates: { canonical: "/areas" },
};

export default function AreasPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-brand-dark">
          Areas We Serve
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-black/60">
          We provide lawn care, landscaping, and hardscaping to residential,
          commercial, and HOA properties
          {business.serviceRadiusNote ? ` ${business.serviceRadiusNote}` : ""}
          . Don&apos;t see your town listed? Give us a call. We may still be
          able to help.
        </p>
      </div>

      <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
        {serviceAreas.map((city) => (
          <li key={city}>
            <Link
              href={`/areas/${slugifyCity(city)}`}
              className="block rounded-lg border border-black/10 px-4 py-6 text-center font-semibold text-brand-dark hover:border-brand-sage hover:text-brand-sage transition"
            >
              {city}, AL
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-12 text-center">
        <a
          href={business.phoneHref}
          className="inline-block rounded-md bg-brand-sage px-6 py-3 font-bold text-white"
        >
          Call {business.phone}
        </a>
      </div>
    </div>
  );
}
