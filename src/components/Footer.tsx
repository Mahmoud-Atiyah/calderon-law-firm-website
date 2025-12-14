import Link from "next/link";

import SiteLogo from "@/components/SiteLogo";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/privacy", label: "Privacy Policy" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/30 bg-navy text-parchment">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <SiteLogo variant="image" tone="dark" />
          <p className="max-w-xl text-sm leading-6 text-parchment/80">
            Calderon Law Firm - Criminal & Traffic Defense in Houston, Texas. Over 25 years
            protecting clients in municipal and county courts across Texas.
          </p>
          <div className="flex flex-wrap gap-3 text-sm font-semibold">
            <a
              href="tel:+17137321800"
              className="rounded-full border border-gold/50 px-4 py-2 transition hover:border-parchment hover:text-parchment"
            >
              Call (713) 732-1800
            </a>
            <Link
              href="/contact"
              className="rounded-full bg-gold px-4 py-2 text-charcoal transition hover:-translate-y-0.5 hover:bg-parchment"
            >
              Request a consultation
            </Link>
          </div>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-[0.28em] text-parchment/70">Navigate</h3>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm font-semibold text-parchment/90 sm:grid-cols-1">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-gold">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-4 text-sm text-parchment/80">
          <div>
            <h3 className="text-xs uppercase tracking-[0.28em] text-parchment/70">Contact</h3>
            <p className="mt-3 leading-6">
              1028 Edgebrook Dr
              <br />
              Houston, TX 77034
            </p>
            <p className="mt-2">
              Phone:{" "}
              <a className="underline-offset-4 hover:underline" href="tel:+17137321800">
                (713) 732-1800
              </a>
            </p>
            <p className="mt-1">Jurisdiction: Texas | Bar #24000595</p>
          </div>
          <p className="text-xs leading-5 text-parchment/70">
            This website is for informational purposes only and does not constitute legal advice.
            Viewing this site or contacting the firm does not create an attorney-client relationship.
          </p>
        </div>
      </div>
      <div className="border-t border-parchment/10 px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 py-4 text-sm text-parchment/70 lg:flex-row lg:items-center lg:justify-between">
          <p>
            {"\u00a9"} {new Date().getFullYear()} Calderon Law Firm, Houston, Texas. All rights
            reserved.
          </p>
          <div className="flex flex-wrap gap-3">
            <span>State Bar of Texas | Bar #24000595</span>
            <span>Texas Tech University School of Law (J.D., 1997)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
