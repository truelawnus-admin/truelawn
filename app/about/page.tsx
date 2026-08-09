import type { Metadata } from "next";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "About Us",
  description: `${business.name} has provided professional lawn care, landscaping, and hardscaping to the Greater Birmingham, AL area for ${business.yearsInBusiness}+ years.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-4xl font-extrabold text-brand-dark">
        About {business.name}
      </h1>
      <p className="mt-6 text-lg text-black/70">
        For {business.yearsInBusiness}+ years, {business.name} has provided
        professional lawn care, landscaping, and hardscaping to homeowners,
        businesses, and HOAs across the Greater Birmingham, AL area. We treat
        every property like it&apos;s our own, so it&apos;s left in pristine
        condition after every visit.
      </p>
      <p className="mt-4 text-lg text-black/70">
        We work with residential, commercial, and HOA properties of every
        size, and every job starts with a free, no-obligation estimate.
      </p>

      <div className="mt-10 rounded-xl bg-black/[.03] p-8">
        <h2 className="text-xl font-bold text-brand-dark">Our Guarantee</h2>
        <p className="mt-2 text-black/70">{business.guarantee}</p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href={business.phoneHref}
          className="rounded-md bg-brand-sage px-6 py-3 font-bold text-white"
        >
          Call {business.phone}
        </a>
      </div>
    </div>
  );
}
