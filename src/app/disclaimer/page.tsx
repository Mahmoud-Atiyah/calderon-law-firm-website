export const metadata = {
  title: "Disclaimer | Calderon Law Firm",
  description: "Disclaimer for Calderon Law Firm website.",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 pb-20 lg:px-8">
      <h1 className="font-heading text-3xl text-navy">Disclaimer</h1>
      <div className="mt-4 space-y-3 text-sm leading-7 text-charcoal/85">
        <p>
          This website is for informational purposes only and does not provide legal advice. Viewing
          this site, submitting information, or contacting the firm does not create an
          attorney-client relationship.
        </p>
        <p>
          Do not send confidential information through this site. Case results and testimonials do
          not guarantee similar outcomes in any future matter.
        </p>
        <p>
          For advice about your specific situation, please call (713) 732-1800 to request a
          consultation.
        </p>
      </div>
    </div>
  );
}
