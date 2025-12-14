import PageHeader from "@/components/PageHeader";
import CallToAction from "@/components/CallToAction";

export const metadata = {
  title: "Resources | Calderon Law Firm",
  description:
    "Educational articles about traffic tickets, DWI, and court appearances in Houston, Texas.",
};

const articles = [
  "What to Do After Receiving a Traffic Ticket in Houston",
  "What to Expect at Your First Court Appearance",
  "Understanding DWI Charges in Texas",
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 lg:px-8">
      <PageHeader
        title="Resources & Articles"
        description="Practical guidance to help you understand the process in Houston municipal and county courts."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {articles.map((title) => (
          <div
            key={title}
            className="rounded-2xl border border-gray/70 bg-white/90 p-5 shadow-md shadow-black/5"
          >
            <h3 className="font-heading text-lg text-navy">{title}</h3>
            <p className="mt-2 text-sm text-charcoal/80">
              Article coming soon. This space will be updated with actionable information for
              clients and visitors.
            </p>
          </div>
        ))}
      </div>

      <CallToAction
        heading="Have questions about your case?"
        subheading="Call (713) 732-1800 or request a consultation. Get clear answers about next steps."
        primaryLabel="Call (713) 732-1800"
        primaryHref="tel:+17137321800"
        secondaryLabel="Request a consultation"
        secondaryHref="/contact"
      />
    </div>
  );
}
