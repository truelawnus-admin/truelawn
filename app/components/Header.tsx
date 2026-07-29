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
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-black/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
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
              className="hover:text-brand-green transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={business.phoneHref}
          className="hidden md:inline-flex items-center gap-2 rounded-md bg-brand-green px-4 py-2 text-sm font-bold text-white hover:brightness-95 transition"
        >
          Call {business.phone}
        </a>

        <a
          href={business.phoneHref}
          className="md:hidden inline-flex items-center gap-2 rounded-md bg-brand-green px-3 py-2 text-sm font-bold text-white"
          aria-label={`Call ${business.name} at ${business.phone}`}
        >
          Call Now
        </a>
      </div>
    </header>
  );
}
