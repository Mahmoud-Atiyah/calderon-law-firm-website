import PageHeader from "@/components/PageHeader";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import CallToAction from "@/components/CallToAction";

export const metadata = {
  title: "Practice Areas | Calderon Law Firm",
  description:
    "Traffic ticket defense, DWI/DUI, criminal defense, assault, drug charges, theft, prostitution, and hit-and-run representation in Houston, Texas.",
};

const areas = [
  {
    title: "Traffic Ticket Defense",
    summary:
      "Moving violations, speeding, no insurance, school zone, and CDL-sensitive tickets handled across Houston municipal courts.",
    href: "/practice-areas/traffic-ticket-defense",
  },
  {
    title: "DWI / DUI / DWLI",
    summary:
      "Alcohol- and drug-related driving charges, suspended license issues, ALR hearings, and court appearances.",
    href: "/practice-areas/dwi-dui-dwli",
  },
  {
    title: "Criminal Defense (General)",
    summary:
      "Misdemeanor and select felony defense with candid advice and courtroom focus tailored to each case.",
    href: "/practice-areas/criminal-defense",
  },
  {
    title: "Assault & Domestic Violence",
    summary:
      "Sensitive accusations handled with care, including protective order considerations and trial preparation.",
    href: "/practice-areas/assault-domestic-violence",
  },
  {
    title: "Drug Charges",
    summary: "Possession and related narcotics charges with strategic motions and negotiation.",
    href: "/practice-areas/drug-charges",
  },
  {
    title: "Theft / Hot Checks / Robbery",
    summary: "Property and theft-related offenses with emphasis on protecting your record and future.",
    href: "/practice-areas/theft-hot-checks-robbery",
  },
  {
    title: "Prostitution Offenses",
    summary: "Discreet representation aiming to minimize disruption to employment and reputation.",
    href: "/practice-areas/prostitution",
  },
  {
    title: "Hit & Run / Leaving the Scene",
    summary: "Guidance on reporting obligations, negotiations, and court defense for failure-to-stop charges.",
    href: "/practice-areas/hit-and-run",
  },
];

export default function PracticeAreasPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 lg:px-8">
      <PageHeader
        title="Practice Areas"
        description="Defending traffic tickets, DWI/DUI, and criminal charges in Houston and surrounding Texas courts."
      />

      <section className="space-y-4">
        <p className="text-sm leading-7 text-charcoal/85">
          Eddie R. Calderon Jr. helps clients facing traffic violations, DWI/DUI, and a broad range
          of misdemeanor and select felony charges. Cases are handled with clear explanations,
          realistic expectations, and preparation for negotiations or trial as needed.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {areas.map((area) => (
            <PracticeAreaCard key={area.title} {...area} />
          ))}
        </div>
      </section>

      <CallToAction
        heading="Have a court date in Houston or nearby?"
        subheading="Call (713) 732-1800 or request a consultation to discuss your traffic or criminal case."
        primaryLabel="Call (713) 732-1800"
        primaryHref="tel:+17137321800"
        secondaryLabel="Request a consultation"
        secondaryHref="/contact"
      />
    </div>
  );
}
