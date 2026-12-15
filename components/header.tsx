"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { Brand } from "./brand";
import { experiences, rooms } from "@/data/resort";

type NavItem = { label: string; href: string; links?: string[][] };
const menu: NavItem[] = [
  {
    label: "The Resort",
    href: "/about",
    links: [
      ["About Vireya", "/about"],
      ["Amenities", "/amenities"],
      ["Services", "/services"],
      ["Special offers", "/offers"],
      ["Guest stories", "/testimonials"],
      ["FAQs", "/faqs"],
      ["Contact us", "/contact"],
    ],
  },
  {
    label: "Rooms & Suites",
    href: "/rooms",
    links: [["All rooms & suites", "/rooms"], ...rooms.map((r) => [r.title, "/rooms/" + r.slug])],
  },
  { label: "Dining", href: "/dining" },
  { label: "Wellness", href: "/wellness" },
  {
    label: "Experiences",
    href: "/experiences",
    links: [
      ["All experiences", "/experiences"],
      ...experiences.map((r) => [r.title, "/experiences/" + r.slug]),
      ["Weddings & events", "/services/weddings"],
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
];

export function Header() {
  const [open, setOpen] = useState("");
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const root = useRef<HTMLElement>(null);
  const close = () => {
    setOpen("");
    setMobile(false);
  };
  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    const outside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", key);
    window.addEventListener("popstate", close);
    return () => {
      window.removeEventListener("scroll", updateHeader);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", key);
      window.removeEventListener("popstate", close);
    };
  }, []);
  return (
    <header
      className={"header" + (scrolled ? " scrolled" : "") + (mobile ? " expanded" : "")}
      ref={root}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <Brand />
      <nav id="main-nav" aria-label="Main">
        {menu.map(({ label, href, links }) => (
          <div key={label} className="navitem">
            {links ? (
              <>
                <button
                  aria-expanded={open === label}
                  onClick={() => setOpen(open === label ? "" : label)}
                >
                  {label} <ChevronDown size={14} />
                </button>
                {open === label && (
                  <div className="dropdown">
                    {links.map(([name, url]) => (
                      <Link key={url} href={url}>
                        {name}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link href={href}>{label}</Link>
            )}
          </div>
        ))}
        <Link className="mobile-only" href="/contact">
          Contact
        </Link>
      </nav>
      <Link className="book-link" href="/booking">
        Book a Stay <ArrowUpRight size={18} />
      </Link>
      <button
        className="toggle-nav mobile-only"
        aria-controls="main-nav"
        aria-expanded={mobile}
        aria-label={mobile ? "Close navigation" : "Open navigation"}
        onClick={() => {
          setMobile(!mobile);
          setOpen("");
        }}
      >
        {mobile ? <X /> : <Menu />}
      </button>
    </header>
  );
}
