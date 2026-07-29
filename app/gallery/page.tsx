import type { Metadata } from "next";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Before & After Gallery",
  description:
    "See before-and-after photos of True Lawn's lawn care and pressure washing work in Birmingham, AL.",
  alternates: { canonical: "/gallery" },
};

// TODO: replace with real before/after photos once the client provides them.
const placeholders = Array.from({ length: 6 });

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-extrabold text-brand-dark">
        Before &amp; After
      </h1>
      <p className="mt-3 max-w-2xl text-black/60">
        A look at recent lawn care and pressure washing work across the
        Birmingham area. Photos coming soon.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {placeholders.map((_, i) => (
          <div
            key={i}
            className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-black/20 bg-black/[.03] text-sm text-black/40"
          >
            Photo coming soon
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a
          href={business.phoneHref}
          className="inline-block rounded-md bg-brand-green px-6 py-3 font-bold text-white"
        >
          Call {business.phone} for a Free Estimate
        </a>
      </div>
    </div>
  );
}
