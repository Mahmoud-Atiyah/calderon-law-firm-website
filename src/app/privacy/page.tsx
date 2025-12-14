export const metadata = {
  title: "Privacy Policy | Calderon Law Firm",
  description: "Privacy policy for Calderon Law Firm website.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 pb-20 lg:px-8">
      <h1 className="font-heading text-3xl text-navy">Privacy Policy</h1>
      <div className="mt-4 space-y-3 text-sm leading-7 text-charcoal/85">
        <p>
          Calderon Law Firm respects your privacy. Information submitted through this site may be
          used to respond to inquiries and is not shared with third parties except as required by
          law.
        </p>
        <p>
          Submitting a message does not create an attorney-client relationship. Please avoid sending
          confidential details until engagement is confirmed.
        </p>
        <p>
          For questions about this policy, contact the firm at (713) 732-1800.
        </p>
      </div>
    </div>
  );
}
