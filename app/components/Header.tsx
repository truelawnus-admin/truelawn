"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { business } from "@/lib/business";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/areas", label: "Service Areas" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Get a Quote" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-black/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/logo.jpeg"
            alt={business.fullName}
            width={180}
            height={53}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-brand-dark">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-brand-sage transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={business.phoneHref}
          className="hidden md:inline-flex items-center gap-2 rounded-md bg-brand-sage px-4 py-2 text-sm font-bold text-white hover:brightness-95 transition"
        >
          Call {business.phone}
        </a>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 rounded-md bg-brand-sage px-3 py-2 text-sm font-bold text-white"
            aria-label={`Call ${business.name} at ${business.phone}`}
          >
            Call Now
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/10 text-brand-dark"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden border-t border-black/10 bg-background px-4 py-4"
        >
          <ul className="flex flex-col gap-1 text-base font-semibold text-brand-dark">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-2 py-3 hover:bg-black/[.03] hover:text-brand-sage transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
