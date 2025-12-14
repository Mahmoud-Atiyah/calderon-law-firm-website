import CallToAction from "@/components/CallToAction";

type FAQ = { question: string; answer: string };

type PracticeAreaPageProps = {
  title: string;
  intro: string;
  commonCharges: string[];
  consequences: string[];
  howHelps: string[];
  faq: FAQ[];
};

export default function PracticeAreaPage({
  title,
  intro,
  commonCharges,
  consequences,
  howHelps,
  faq,
}: PracticeAreaPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 lg:px-8">
      <header className="mb-8">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">Practice Area</p>
        <h1 className="mt-2 font-heading text-3xl text-navy sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-4xl text-base leading-7 text-charcoal/85">{intro}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <Section title="Common charges and scenarios" items={commonCharges} />
          <Section title="Potential consequences" items={consequences} />
          <Section title="How Eddie helps" items={howHelps} />
        </div>
        <div className="space-y-4 rounded-2xl border border-gray/70 bg-white/90 p-6 shadow-md shadow-black/10">
          <h3 className="font-heading text-xl text-navy">FAQs</h3>
          <dl className="space-y-4 text-sm leading-6 text-charcoal/85">
            {faq.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-navy">{item.question}</dt>
                <dd className="mt-1 text-charcoal/80">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <CallToAction
        heading="Need help with this type of case?"
        subheading="Call (713) 732-1800 or request a consultation. No guarantees of results - just practical guidance and diligent defense."
        primaryLabel="Call (713) 732-1800"
        primaryHref="tel:+17137321800"
        secondaryLabel="Request a consultation"
        secondaryHref="/contact"
      />
    </div>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-gray/70 bg-parchment/70 p-5 shadow-inner shadow-black/5">
      <h3 className="font-heading text-xl text-navy">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-charcoal/85">
        {items.map((item) => (
          <li key={item}>- {item}</li>
        ))}
      </ul>
    </div>
  );
}
