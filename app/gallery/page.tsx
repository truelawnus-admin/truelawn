import Image from "next/image";
import type { Metadata } from "next";
import { business, galleryImages } from "@/lib/business";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "See recent lawn care, landscaping, and pressure washing work by True Lawn in Birmingham, AL and the surrounding area.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-brand-dark">Our Work</h1>
        <p className="mt-3 max-w-2xl mx-auto text-black/60">
          A look at recent lawn care, landscaping, and pressure washing
          projects across the Greater Birmingham area.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image) => (
          <div
            key={image.src}
            className="relative aspect-[4/3] overflow-hidden rounded-lg border border-black/10 bg-black/[.03]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a
          href={business.phoneHref}
          className="inline-block rounded-md bg-brand-sage px-6 py-3 font-bold text-white"
        >
          Call {business.phone} for a Free Estimate
        </a>
      </div>
    </div>
  );
}
