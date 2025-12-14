"use client";

import Link from "next/link";
import { useState } from "react";

import SiteLogo from "@/components/SiteLogo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray/40 bg-parchment/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="Calderon Law Firm home" className="flex items-center gap-2">
            <SiteLogo className="transition-transform hover:translate-y-[-1px]" variant="combined" />
          </Link>
        </div>

        <nav className="hidden items-center gap-8 text-sm font-semibold tracking-wide text-navy lg:flex pr-5">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative pb-1 transition-colors hover:text-gold"
            >
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+17137321800"
            className="rounded-full border border-gold/60 px-4 py-2 text-sm font-semibold text-navy transition hover:border-navy hover:text-navy"
          >
            Call (713) 732-1800
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-parchment shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-charcoal"
          >
            Request a Consultation
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray/60 text-navy lg:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="sr-only">Open menu</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-navy" />
            <span className="block h-0.5 w-6 bg-navy" />
            <span className="block h-0.5 w-6 bg-navy" />
          </div>
        </button>
      </div>

      {open ? (
        <div className="border-t border-gray/40 bg-parchment lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-4">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2 text-sm font-semibold text-navy transition hover:bg-gray/30"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <a
                href="tel:+17137321800"
                className="rounded-lg border border-gold/60 px-3 py-2 text-sm font-semibold text-navy transition hover:border-navy hover:bg-white"
              >
                Call (713) 732-1800
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-navy px-3 py-2 text-sm font-semibold text-parchment transition hover:bg-charcoal"
              >
                Request a Consultation
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
