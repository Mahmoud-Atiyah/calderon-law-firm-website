"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import CallToAction from "@/components/CallToAction";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import TestimonialCard from "@/components/TestimonialCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const practiceAreas = [
  {
    title: "Traffic Ticket Defense",
    summary:
      "Speeding, no insurance, school zone, red light, and other moving violations handled with an eye on your record and insurance rates.",
    href: "/practice-areas/traffic-ticket-defense",
  },
  {
    title: "DWI / DUI / DWLI",
    summary:
      "Defense for alcohol- and drug-related driving charges, including suspended license issues and court appearances across Houston.",
    href: "/practice-areas/dwi-dui-dwli",
  },
  {
    title: "Criminal Defense",
    summary:
      "Representation in misdemeanor and select felony matters with straightforward guidance and courtroom focus.",
    href: "/practice-areas/criminal-defense",
  },
  {
    title: "Assault & Domestic Violence",
    summary:
      "Careful handling of sensitive accusations with attention to protective orders, negotiations, and trial preparation.",
    href: "/practice-areas/assault-domestic-violence",
  },
  {
    title: "Drug Charges",
    summary:
      "Defense for possession and related narcotics allegations with strategic motions and negotiation.",
    href: "/practice-areas/drug-charges",
  },
  {
    title: "Theft / Hot Checks / Robbery",
    summary: "Protecting your record in property and theft-related cases in municipal and county courts.",
    href: "/practice-areas/theft-hot-checks-robbery",
  },
  {
    title: "Prostitution Offenses",
    summary: "Discreet representation focused on minimizing long-term impact on employment and reputation.",
    href: "/practice-areas/prostitution",
  },
  {
    title: "Hit & Run / Leaving the Scene",
    summary: "Guidance on reporting, negotiations, and court strategy for failure-to-stop allegations.",
    href: "/practice-areas/hit-and-run",
  },
];

const testimonials = [
  {
    quote:
      "Professional, honest, and patient. He explained every step and resolved my ticket without surprises.",
    name: "Traffic client, Houston",
  },
  {
    quote:
      "Clear communication and strong courtroom presence. I felt prepared for each hearing and knew my options.",
    name: "Criminal defense client",
  },
  {
    quote:
      "Responsive and respectful. He guided me through a difficult situation with practical advice that made sense.",
    name: "Client, Harris County",
  },
];

const processSteps = [
  { title: "Call or submit the form", detail: "Share the charge, court, and any dates coming up." },
  {
    title: "Strategy discussion",
    detail: "Review options, potential outcomes, and next appearances with straightforward advice.",
  },
  {
    title: "Representation",
    detail: "Court appearances, negotiations, and motion practice to safeguard your rights and record.",
  },
];

export default function Home() {
  const pageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const heroTimeline = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.9 },
      });

      heroTimeline
        .from(".hero-badge", { opacity: 0, y: 16 })
        .from(".hero-title", { opacity: 0, y: 20 }, "-=0.35")
        .from(".hero-copy", { opacity: 0, y: 20 }, "-=0.25")
        .from(".hero-cta-item", { opacity: 0, y: 18, stagger: 0.08 }, "-=0.2")
        .from(".hero-card", { opacity: 0, y: 22 }, "-=0.15");

      const fadeUps = gsap.utils.toArray<HTMLElement>(".anim-fade-up");
      fadeUps.forEach((element) => {
        const delayClass = Array.from(element.classList).find((cls) => cls.startsWith("anim-delay-"));
        const delayValue = delayClass ? Number(delayClass.split("-").pop()) * 0.08 : 0;

        gsap.from(element, {
          opacity: 0,
          y: 26,
          duration: 0.9,
          ease: "power3.out",
          delay: delayValue,
          scrollTrigger: {
            trigger: element,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="mx-auto max-w-6xl px-6 pb-20 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl border border-gold/50 bg-parchment shadow-xl shadow-black/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(10,24,51,0.08),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(181,148,84,0.16),transparent_35%)]" />
        <div className="relative grid gap-10 px-6 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-16">
          <div className="space-y-6">
            <div className="hero-badge inline-flex items-center gap-2 rounded-full bg-gold/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-navy anim-fade-up anim-delay-1">
              Houston Criminal & Traffic Defense Attorney
            </div>
            <h1 className="hero-title font-heading text-4xl text-navy sm:text-5xl anim-fade-up anim-delay-2">
              Protecting your rights in traffic, DWI, and criminal cases across Houston and Texas
              courts.
            </h1>
            <p className="hero-copy max-w-2xl text-lg leading-7 text-charcoal/85 anim-fade-up anim-delay-3">
              Eddie R. Calderon Jr. has over 25 years of experience defending people in Texas
              criminal and traffic courts. He pairs defense advocacy with insight from service as a
              municipal prosecutor and associate judge to guide clients through high-stakes moments.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold anim-fade-up anim-delay-4">
              <Link
                href="tel:+17137321800"
                className="hero-cta-item rounded-full bg-navy px-5 py-3 text-parchment shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:bg-charcoal"
              >
                Call (713) 732-1800
              </Link>
              <Link
                href="/contact"
                className="hero-cta-item rounded-full border border-gold/70 px-5 py-3 text-navy transition hover:-translate-y-0.5 hover:border-navy hover:text-navy"
              >
                Request a Consultation
              </Link>
              <span className="hero-cta-item text-xs text-charcoal/70">
                Over 25 years in Texas courts.
              </span>
            </div>
          </div>
          <div className="hero-card relative rounded-2xl border border-gray/60 bg-white/90 p-6 shadow-lg shadow-black/10 anim-fade-up">
            <p className="text-xs uppercase tracking-[0.26em] text-gold">
              Quick Stats & Focus
            </p>
            <div className="mt-5 grid gap-4">
              <div className="rounded-xl border border-gold/50 bg-navy/90 px-4 py-3 text-parchment shadow-inner shadow-black/20 anim-fade-up anim-delay-1">
                25+ Years in Practice
              </div>
              <div className="rounded-xl border border-gray/70 bg-parchment px-4 py-3 text-navy shadow-inner shadow-black/10 anim-fade-up anim-delay-2">
                Focused on Criminal & Traffic Defense
              </div>
              <div className="rounded-xl border border-gray/70 bg-parchment px-4 py-3 text-navy shadow-inner shadow-black/10 anim-fade-up anim-delay-3">
                Serving Houston & Surrounding Courts
              </div>
            </div>
            <div className="mt-5 rounded-xl border border-gold/50 bg-gold/15 px-4 py-3 text-sm text-charcoal/85 anim-fade-up anim-delay-4">
              Prosecutor for South Houston Municipal Court and Associate Municipal Court Judge in
              Houston - perspective from both sides of the courtroom.
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 space-y-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between anim-fade-up">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-gold">Practice Areas</p>
            <h2 className="mt-2 font-heading text-3xl text-navy sm:text-4xl">
              Defense for traffic, DWI, and criminal cases.
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-charcoal/80">
              Eddie defends people in municipal and county courts across Houston, focusing on
              traffic ticket representation, DWI/DUI, and everyday criminal charges that affect
              careers, licenses, and futures.
            </p>
          </div>
          <Link
            href="/practice-areas"
            className="hidden rounded-full border border-gold/60 px-4 py-2 text-sm font-semibold text-navy transition hover:border-navy hover:text-navy lg:inline-flex"
          >
            View all practice areas
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {practiceAreas.map((area, index) => (
            <PracticeAreaCard
              key={area.title}
              {...area}
              className={`anim-fade-up anim-delay-${(index % 4) + 1}`}
            />
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-8 rounded-3xl border border-gray/70 bg-white/90 p-8 shadow-lg shadow-black/10 lg:grid-cols-[1.2fr_0.8fr] anim-fade-up">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.26em] text-gold">
            Why Choose Eddie R. Calderon Jr.
          </p>
          <h3 className="font-heading text-2xl text-navy">
            Defense insight shaped by prosecution and judicial service.
          </h3>
          <ul className="space-y-3 text-sm leading-7 text-charcoal/85">
            <li>Defense lawyer with over 25 years focused on criminal and traffic matters.</li>
            <li>
              Former prosecutor for South Houston Municipal Court - understands how cases are built
              and negotiated.
            </li>
            <li>
              Associate Municipal Court Judge in Houston - brings perspective from the bench to case
              strategy and expectations.
            </li>
            <li>Personalized attention, clear explanations, and honest expectations at each step.</li>
            <li>Local knowledge of municipal and county courts across the Houston area.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-gold/50 bg-gold/15 p-6 text-charcoal anim-fade-up anim-delay-2">
          <h4 className="font-heading text-xl text-navy">Municipal Court Experience</h4>
          <p className="mt-3 text-sm leading-6 text-charcoal/85">
            Eddie serves as a prosecutor for the South Houston Municipal Court and as an Associate
            Municipal Court Judge in Houston (reappointed to a two-year term). This dual experience
            gives him insight into how prosecutors evaluate files and how judges view arguments,
            helping shape realistic strategies for clients.
          </p>
        </div>
      </section>

      <section className="mt-16">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between anim-fade-up">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-gold">Testimonials</p>
            <h3 className="font-heading text-3xl text-navy">Professionalism and clear guidance.</h3>
          </div>
          <Link
            href="/contact"
            className="rounded-full border border-gold/60 px-4 py-2 text-sm font-semibold text-navy transition hover:border-navy hover:text-navy"
          >
            Request a consultation
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <TestimonialCard
              key={item.quote}
              {...item}
              className={`anim-fade-up anim-delay-${(index % 3) + 1}`}
            />
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-3xl border border-gray/70 bg-white/90 p-8 shadow-lg shadow-black/10 anim-fade-up">
        <p className="text-xs uppercase tracking-[0.26em] text-gold">How the Process Works</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className={`rounded-2xl border border-gray/60 bg-parchment px-5 py-4 text-charcoal anim-fade-up anim-delay-${(index % 3) + 1}`}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Step {index + 1}
              </span>
              <h4 className="mt-2 font-heading text-lg text-navy">{step.title}</h4>
              <p className="mt-2 text-sm leading-6 text-charcoal/80">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <CallToAction
        heading="Facing charges or a ticket in Houston? Get experienced help today."
        subheading="Call (713) 732-1800 or request a consultation. No promises of results - just candid guidance and diligent defense."
        primaryLabel="Call (713) 732-1800"
        primaryHref="tel:+17137321800"
        secondaryLabel="Request a consultation"
        secondaryHref="/contact"
      />
    </div>
  );
}
