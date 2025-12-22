import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Calderon Law Firm",
  image: "https://calderonlawfirm.com/logo.png",
  telephone: "+1-713-732-1800",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1028 Edgebrook Dr",
    addressLocality: "Houston",
    addressRegion: "TX",
    postalCode: "77034",
    addressCountry: "US",
  },
  areaServed: "Houston, Texas and surrounding areas",
  url: "https://calderonlawfirm.com",
  founder: "Eddie R. Calderon Jr.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://calderonlawfirm.com"),
  title: "Eddie R. Calderon Jr. | Criminal Defense & Traffic Attorney in Houston, TX",
  description:
    "Eddie R. Calderon Jr., a Houston criminal defense and traffic attorney with over 25 years of experience, represents clients in DWI, assault, drug charges, traffic tickets, and more. Call (713) 732-1800 to discuss your case.",
  openGraph: {
    title: "Eddie R. Calderon Jr. | Criminal Defense & Traffic Attorney in Houston, TX",
    description:
      "Eddie R. Calderon Jr., a Houston criminal defense and traffic attorney with over 25 years of experience, represents clients in DWI, assault, drug charges, traffic tickets, and more. Call (713) 732-1800 to discuss your case.",
    url: "https://calderonlawfirm.com",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800;900&family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-parchment text-charcoal antialiased font-sans"
      >
        <div className="relative isolate">
          <div className="pointer-events-none absolute inset-x-0 top-[-14rem] -z-10 h-[30rem] bg-[radial-gradient(circle_at_20%_20%,rgba(10,24,51,0.08),transparent_42%),radial-gradient(circle_at_80%_0%,rgba(181,148,84,0.12),transparent_35%)]" />
          <Header />
          <main className="relative z-10">{children}</main>
          <Footer />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
