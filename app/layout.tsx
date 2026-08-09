import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LocalBusinessSchema from "./components/LocalBusinessSchema";

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const headingFont = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const siteUrl = "https://truelawn.us";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "True Lawn | Lawn Care, Landscaping & Hardscaping in Birmingham, AL",
    template: "%s | True Lawn",
  },
  description:
    "True Lawn provides professional lawn care, landscaping, hardscaping, and pressure washing across Birmingham, Hoover, Homewood, Vestavia Hills, Alabaster, Helena, Pelham, and the surrounding Central Alabama area. Free estimates, satisfaction guaranteed.",
  openGraph: {
    type: "website",
    siteName: "True Lawn",
    title: "True Lawn | Lawn Care, Landscaping & Hardscaping in Birmingham, AL",
    description:
      "Professional lawn care, landscaping, hardscaping, and pressure washing serving the Greater Birmingham, AL area. Free estimates, satisfaction guaranteed.",
    url: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LocalBusinessSchema />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
