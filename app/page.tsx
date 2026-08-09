import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  business,
  owners,
  services,
  serviceAreas,
  slugifyCity,
} from "@/lib/business";

export const metadata: Metadata = {
  title: "Lawn Care, Landscaping & Hardscaping in Birmingham, AL",
  description:
    "True Lawn provides professional lawn care, landscaping, hardscaping, and pressure washing across Birmingham, AL and the surrounding area. Free estimates, satisfaction guaranteed.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-dark via-brand-dark to-[#2a332a] text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28 text-center">
          <p className="text-brand-sage font-semibold tracking-wide uppercase text-sm">
            Serving Birmingham, AL and the Surrounding Area
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight max-w-2xl mx-auto">
            Lawn Care, Landscaping &amp; Hardscaping You Can{" "}
            <span className="text-brand-sage">Trust</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80 mx-auto">
            {business.yearsInBusiness}+ years of experience keeping homes and
            businesses across Greater Birmingham in pristine condition. Free
            estimates on every job, and your satisfaction is guaranteed.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={business.phoneHref}
              className="rounded-md bg-brand-sage px-6 py-3 font-bold text-white hover:brightness-95 transition"
            >
              Call {business.phone}
            </a>
            <Link
              href="/contact"
              className="rounded-md border border-white/30 px-6 py-3 font-bold text-white hover:bg-white/10 transition"
            >
              Request a Free Quote
            </Link>
          </div>
          <p className="mt-3 text-sm text-white/60">
            Call or text. We respond fast.
          </p>
          <dl className="mt-12 grid grid-cols-3 gap-6 max-w-xl mx-auto text-center">
            <div>
              <dt className="text-2xl font-extrabold text-brand-sage">
                {business.yearsInBusiness}+
              </dt>
              <dd className="text-sm text-white/70">Years in Business</dd>
            </div>
            <div>
              <dt className="text-2xl font-extrabold text-brand-sage">
                Free
              </dt>
              <dd className="text-sm text-white/70">Estimates</dd>
            </div>
            <div>
              <dt className="text-2xl font-extrabold text-brand-sage">
                100%
              </dt>
              <dd className="text-sm text-white/70">Satisfaction Guarantee</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-brand-dark">
          Our Services
        </h2>
        <p className="mt-2 text-black/60 max-w-2xl mx-auto">
          From routine mowing to hardscape construction, we handle the work
          that keeps your property looking its best.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group rounded-lg border border-black/10 p-6 hover:border-brand-sage hover:shadow-md transition"
            >
              <h3 className="text-xl font-bold text-brand-dark group-hover:text-brand-sage">
                {service.name}
              </h3>
              <p className="mt-2 text-black/60">{service.shortDescription}</p>
              <span className="mt-4 inline-block text-brand-stone font-semibold">
                Learn More →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-black/[.03] py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl font-extrabold text-brand-dark">
            Areas We Serve
          </h2>
          <p className="mt-2 text-black/60 max-w-2xl mx-auto">
            We provide residential, commercial, and HOA lawn care and
            landscaping throughout the Greater Birmingham area
            {business.serviceRadiusNote
              ? `, all ${business.serviceRadiusNote}`
              : ""}
            .
          </p>
          <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {serviceAreas.map((city) => (
              <li key={city}>
                <Link
                  href={`/areas/${slugifyCity(city)}`}
                  className="block rounded-md bg-white px-4 py-3 text-center font-semibold text-brand-dark border border-black/10 hover:border-brand-sage hover:text-brand-sage transition"
                >
                  {city}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-brand-dark">
          Locally Owned &amp; Operated
        </h2>
        <p className="mt-2 text-black/60 max-w-2xl mx-auto">
          True Lawn is locally owned, so when you call, you&apos;re speaking
          directly with the person doing the work.
        </p>
        <div className="mt-8 max-w-xs mx-auto">
          {owners.map((owner, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center gap-4 rounded-lg border border-black/10 p-8"
            >
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full bg-black/10">
                <Image
                  src={owner.photo}
                  alt={`${owner.name}, owner of True Lawn`}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-lg font-bold text-brand-dark">
                  {owner.name}
                </p>
                <p className="text-sm text-black/50">{owner.role}</p>
                <a
                  href={`mailto:${owner.email}`}
                  className="mt-2 block text-sm text-brand-stone hover:underline"
                >
                  {owner.email}
                </a>
                <a
                  href={owner.phoneHref}
                  className="mt-1 block text-sm text-brand-sage font-semibold hover:underline"
                >
                  {owner.phone}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-xl bg-brand-stone px-8 py-12 text-center text-white">
          <h2 className="text-3xl font-extrabold">
            Ready for a Free Estimate?
          </h2>
          <p className="mt-3 text-white/80 max-w-xl mx-auto">
            Call or send us your details and we&apos;ll get back to you fast,
            usually within an hour.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={business.phoneHref}
              className="rounded-md bg-white px-6 py-3 font-bold text-brand-stone hover:brightness-95 transition"
            >
              Call {business.phone}
            </a>
            <Link
              href="/contact"
              className="rounded-md border border-white/40 px-6 py-3 font-bold text-white hover:bg-white/10 transition"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
