import type { Metadata } from "next";
import { business, services } from "@/lib/business";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Request a free lawn care, landscaping, hardscaping, or pressure washing estimate from True Lawn. Call, text, or send your details and we'll respond within an hour.",
  alternates: { canonical: "/contact" },
};

// TODO: replace with a real Formspree form ID (or other form backend) before launch.
// Sign up free at https://formspree.io, create a form, and paste the ID below.
const FORMSPREE_ID = "YOUR_FORM_ID";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-brand-dark">
          Get a Free Quote
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-black/60">
          Prefer to talk? Call or text us directly. We respond within an
          hour.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <a
          href={business.phoneHref}
          className="inline-block rounded-md bg-brand-sage px-6 py-3 font-bold text-white"
        >
          Call {business.phone}
        </a>
        <a
          href={business.smsHref}
          className="inline-block rounded-md border border-black/20 px-6 py-3 font-bold text-brand-dark hover:bg-black/[.03]"
        >
          Text Us
        </a>
      </div>

      <form
        action={`https://formspree.io/f/${FORMSPREE_ID}`}
        method="POST"
        className="mt-10 grid gap-5 rounded-xl border border-black/10 p-8"
      >
        <div className="grid gap-2 sm:grid-cols-2 sm:gap-5">
          <label className="text-sm font-semibold text-brand-dark">
            Name
            <input
              type="text"
              name="name"
              required
              className="mt-1 w-full rounded-md border border-black/20 px-3 py-2"
            />
          </label>
          <label className="text-sm font-semibold text-brand-dark">
            Phone
            <input
              type="tel"
              name="phone"
              required
              className="mt-1 w-full rounded-md border border-black/20 px-3 py-2"
            />
          </label>
        </div>

        <label className="text-sm font-semibold text-brand-dark">
          Property Address / City
          <input
            type="text"
            name="address"
            required
            className="mt-1 w-full rounded-md border border-black/20 px-3 py-2"
          />
        </label>

        <label className="text-sm font-semibold text-brand-dark">
          Service Needed
          <select
            name="service"
            required
            className="mt-1 w-full rounded-md border border-black/20 px-3 py-2 bg-white"
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.name}>
                {service.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="text-sm font-semibold text-brand-dark">
          Details
          <textarea
            name="message"
            rows={4}
            className="mt-1 w-full rounded-md border border-black/20 px-3 py-2"
          />
        </label>

        <button
          type="submit"
          className="rounded-md bg-brand-stone px-6 py-3 font-bold text-white hover:brightness-95 transition"
        >
          Request My Free Quote
        </button>

        <p className="text-xs text-black/50">
          ${business.minimumCharge} minimum. We typically respond within an
          hour during business hours.
        </p>
      </form>
    </div>
  );
}
