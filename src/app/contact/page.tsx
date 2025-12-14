import CallToAction from "@/components/CallToAction";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Contact Calderon Law Firm | Houston Criminal & Traffic Defense",
  description:
    "Contact Eddie R. Calderon Jr. for criminal defense and traffic ticket matters in Houston, Texas. Call (713) 732-1800 or request a consultation.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 lg:px-8">
      <PageHeader
        title="Contact Calderon Law Firm"
        description="Call (713) 732-1800 or request a consultation for criminal defense and traffic matters in Houston, Texas."
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4 rounded-2xl border border-gray/70 bg-white/90 p-6 shadow-md shadow-black/10">
          <h2 className="font-heading text-xl text-navy">Office Details</h2>
          <p className="text-sm leading-6 text-charcoal/85">
            Phone:{" "}
            <a className="underline-offset-4 hover:underline" href="tel:+17137321800">
              (713) 732-1800
            </a>
          </p>
          <p className="text-sm leading-6 text-charcoal/85">
            Address:
            <br />
            1028 Edgebrook Dr
            <br />
            Houston, TX 77034
          </p>
          <div className="rounded-xl border border-gold/40 bg-gold/15 px-4 py-3 text-sm text-charcoal/85">
            Map placeholder: embed a map of 1028 Edgebrook Dr, Houston, TX 77034.
          </div>
          <p className="text-xs text-charcoal/70">
            This form does not create an attorney-client relationship. Do not submit confidential
            information until an engagement is confirmed.
          </p>
        </div>

        <ContactForm />
      </div>

      <CallToAction
        heading="Facing a court date? Get experienced help today."
        subheading="Call (713) 732-1800 or send a message. No guarantees of results - you'll receive candid guidance and steady representation."
        primaryLabel="Call (713) 732-1800"
        primaryHref="tel:+17137321800"
        secondaryLabel="Request a consultation"
        secondaryHref="/contact"
      />
    </div>
  );
}
