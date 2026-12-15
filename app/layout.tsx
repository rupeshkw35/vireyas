import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { ArrowUp } from "lucide-react";
import { Brand } from "@/components/brand";
import { Header } from "@/components/header";
import { resort } from "@/data/resort";
import "./globals.css";
import "./stay.css";
import "./content.css";

const serif = localFont({
  variable: "--serif",
  src: [
    {
      path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
});
const sans = localFont({
  variable: "--sans",
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
});

export const metadata: Metadata = {
  title: { default: "Vireya Resort & Spa — Uluwatu, Bali", template: "%s | Vireya Resort & Spa" },
  description:
    "Explore Vireya, a private clifftop retreat in Uluwatu, Bali. Ocean suites, pool villas, island dining and a garden spa above the Indian Ocean.",
};

const groups = [
  [
    "Discover",
    ["The resort", "/about"],
    ["Rooms & suites", "/rooms"],
    ["Dining", "/dining"],
    ["Wellness", "/wellness"],
    ["Experiences", "/experiences"],
    ["Gallery", "/gallery"],
  ],
  [
    "Plan a stay",
    ["Amenities", "/amenities"],
    ["Services", "/services"],
    ["Special offers", "/offers"],
    ["Weddings", "/services/weddings"],
    ["Book a stay", "/booking"],
  ],
  [
    "More",
    ["Island journal", "/blog"],
    ["Guest stories", "/testimonials"],
    ["FAQs", "/faqs"],
    ["Contact us", "/contact"],
  ],
] as const;

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>{resort.address}</p>
            <a href={"mailto:" + resort.email}>{resort.email}</a>
            <a href={"tel:" + resort.phone.replaceAll(" ", "")}>{resort.phone}</a>
          </div>
          {groups.map(([name, ...links]) => (
            <div key={name}>
              <div className="eyebrow">{name}</div>
              {links.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="copyright">
          © 2026 {resort.name}
          <a href="#top">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={serif.variable + " " + sans.variable}>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
