import PageHeader from "@/components/PageHeader";
import CallToAction from "@/components/CallToAction";

export const metadata = {
  title: "About Eddie R. Calderon Jr. | Houston Criminal Defense Lawyer",
  description:
    "Learn about Eddie R. Calderon Jr., a Houston criminal defense and traffic attorney with over 25 years of experience, former municipal prosecutor, and associate municipal court judge.",
};

const memberships = [
  "State Bar of Texas | Bar #24000595 (since 1997)",
  "Licensed in Texas courts",
  "Texas Tech University School of Law, J.D. 1997",
];

const values = [
  "Honesty and clear guidance on realistic outcomes",
  "Respectful, prompt communication",
  "Diligent preparation for motions, negotiations, and trial",
  "Focus on minimizing long-term consequences to record and license",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-20 lg:px-8">
      <PageHeader
        title="About Eddie R. Calderon Jr."
        description="Attorney & Counselor at Law | Calderon Law Firm | Houston, Texas"
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5 rounded-2xl border border-gray/70 bg-white/90 p-6 shadow-md shadow-black/10">
          <h2 className="font-heading text-2xl text-navy">Background & Experience</h2>
          <p className="text-sm leading-7 text-charcoal/85">
            Eddie R. Calderon Jr. founded Calderon Law Firm to focus on criminal defense and traffic
            ticket representation in Houston and surrounding Texas courts. He earned his J.D. from
            Texas Tech University School of Law in 1997 and has been licensed in Texas since the
            same year.
          </p>
          <p className="text-sm leading-7 text-charcoal/85">
            His practice centers on defending people facing DWI/DUI, traffic violations, assault and
            domestic violence allegations, drug charges, theft offenses, and related criminal
            matters. Clients rely on his straightforward advice and steady courtroom presence.
          </p>
          <p className="text-sm leading-7 text-charcoal/85">
            Eddie also serves as a prosecutor for the South Houston Municipal Court and as an
            Associate Municipal Court Judge in Houston, where he has been reappointed to a two-year
            term. This dual perspective helps him anticipate how prosecutors build cases and how
            judges view arguments and evidence.
          </p>
        </div>

        <div className="space-y-5 rounded-2xl border border-gold/50 bg-gold/15 p-6">
          <h3 className="font-heading text-xl text-navy">Professional Snapshot</h3>
          <ul className="space-y-2 text-sm leading-6 text-charcoal/85">
            {memberships.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
          <div className="rounded-xl border border-gold/40 bg-white/80 p-4 shadow-inner shadow-black/5">
            <h4 className="font-heading text-lg text-navy">Perspective</h4>
            <p className="mt-2 text-sm leading-6 text-charcoal/85">
              With experience as defense counsel, municipal prosecutor, and associate judge, Eddie
              approaches each matter with a 360-degree understanding of courtroom dynamics and
              procedure.
            </p>
          </div>
        </div>
      </div>

      <section className="mt-12 rounded-2xl border border-gray/70 bg-white/90 p-6 shadow-md shadow-black/10">
        <h3 className="font-heading text-xl text-navy">Approach & Values</h3>
        <p className="mt-2 text-sm leading-6 text-charcoal/85">
          Eddie believes clients deserve candid guidance and preparation that respects their time,
          livelihood, and record. He emphasizes:
        </p>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {values.map((value) => (
            <li
              key={value}
              className="rounded-xl border border-gray/60 bg-parchment px-4 py-3 text-sm text-charcoal/85"
            >
              - {value}
            </li>
          ))}
        </ul>
      </section>

      <CallToAction
        heading="Need steady guidance for a criminal or traffic matter?"
        subheading="Call (713) 732-1800 or request a consultation to discuss next steps."
        primaryLabel="Call (713) 732-1800"
        primaryHref="tel:+17137321800"
        secondaryLabel="Request a consultation"
        secondaryHref="/contact"
      />
    </div>
  );
}
