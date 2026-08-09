import Link from "next/link";
import { business, serviceAreas, services, slugifyCity } from "@/lib/business";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-lg font-bold">
            <span className="text-brand-stone">True</span>
            <span className="text-brand-sage">Lawn</span>
          </h3>
          <p className="mt-2 text-sm text-white/70">{business.tagline}</p>
          <p className="mt-4 text-sm text-white/70">
            {business.yearsInBusiness}+ years of professional lawn care,
            landscaping, hardscaping, and pressure washing.
          </p>
          <a
            href={business.phoneHref}
            className="mt-4 inline-block font-semibold text-brand-sage"
          >
            {business.phone}
          </a>
          <p className="mt-1 text-xs text-white/50">Call or text</p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Service Areas</h4>
          <ul className="grid grid-cols-2 gap-x-2 gap-y-2 text-sm text-white/70">
            {serviceAreas.slice(0, 8).map((city) => (
              <li key={city}>
                <Link
                  href={`/areas/${slugifyCity(city)}`}
                  className="hover:text-white"
                >
                  {city}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/areas"
            className="mt-3 inline-block text-sm font-semibold text-brand-sage hover:underline"
          >
            View All Service Areas →
          </Link>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Get In Touch</h4>
          <p className="text-sm text-white/70">{business.hoursNote}</p>
          <p className="text-sm text-white/70 mt-2">Free estimates. Request a quote.</p>
          <Link
            href="/contact"
            className="mt-4 inline-block rounded-md bg-brand-sage px-4 py-2 text-sm font-bold text-white"
          >
            Request a Quote
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {year} {business.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
