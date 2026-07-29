import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LocalBusinessSchema from "./components/LocalBusinessSchema";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://truelawn.us";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "True Lawn | Lawn Care & Pressure Washing in Birmingham, AL",
    template: "%s | True Lawn",
  },
  description:
    "True Lawn provides professional lawn mowing, pressure washing, and property maintenance across Birmingham, Hoover, Hueytown, Bessemer and Jefferson County, AL. Free estimates, satisfaction guaranteed.",
  openGraph: {
    type: "website",
    siteName: "True Lawn",
    title: "True Lawn | Lawn Care & Pressure Washing in Birmingham, AL",
    description:
      "Professional lawn care and pressure washing serving the greater Birmingham, AL area. Free estimates, satisfaction guaranteed.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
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
