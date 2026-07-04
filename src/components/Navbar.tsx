"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import MotifIcon from "@/components/icons/MotifIcon";

const links = [
  { href: "/mosques", label: "Mosques" },
  { href: "/tours", label: "Tours" },
  { href: "/visit", label: "Visitor Info" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold-400/20 bg-lagoon-950/95 backdrop-blur supports-[backdrop-filter]:bg-lagoon-950/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sand-50"
          onClick={() => setOpen(false)}
        >
          <MotifIcon motif="star" className="h-6 w-6 text-gold-400" />
          <span className="font-serif text-lg font-semibold tracking-wide">
            Zanzibar Mosque Tour
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sand-100/85 transition-colors duration-200 hover:text-gold-400"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/tours"
            className="rounded-full bg-gold-500 px-4 py-2 text-sm font-semibold text-lagoon-950 transition-colors duration-200 hover:bg-gold-400"
          >
            Plan a Visit
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-sand-100 md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-gold-400/20 bg-lagoon-950 px-5 pb-5 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-2.5 text-sand-100/90 transition-colors duration-200 hover:bg-lagoon-900 hover:text-gold-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/tours"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-gold-500 px-4 py-2.5 text-center text-sm font-semibold text-lagoon-950 transition-colors duration-200 hover:bg-gold-400"
              >
                Plan a Visit
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
