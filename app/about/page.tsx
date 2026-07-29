import type { Metadata } from "next";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "About Us",
  description: `${business.yearsInBusiness} years of professional lawn care and pressure washing in the greater Birmingham, AL area.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-extrabold text-brand-dark">
        About {business.name}
      </h1>
      <p className="mt-6 text-lg text-black/70">
        For {business.yearsInBusiness}{" "}
        years, {business.name} has provided professional lawn care and
        pressure washing to homeowners, businesses, and HOAs across the
        greater Birmingham, AL area. We treat every property like it&apos;s
        our own, making sure it&apos;s left in pristine condition every time.
      </p>
      <p className="mt-4 text-lg text-black/70">
        We work with residential, commercial, and HOA properties, and every
        job starts with a free estimate.
      </p>

      <div className="mt-10 rounded-xl bg-black/[.03] p-8">
        <h2 className="text-xl font-bold text-brand-dark">Our Guarantee</h2>
        <p className="mt-2 text-black/70">{business.guarantee}</p>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href={business.phoneHref}
          className="rounded-md bg-brand-green px-6 py-3 font-bold text-white"
        >
          Call {business.phone}
        </a>
      </div>
    </div>
  );
}
