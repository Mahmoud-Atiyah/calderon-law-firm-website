import PracticeAreaPage from "@/components/PracticeAreaPage";

export const metadata = {
  title: "Houston Criminal Defense Lawyer | Calderon Law Firm",
  description:
    "Criminal defense for misdemeanors and select felonies in Houston and surrounding Texas courts with over 25 years of experience.",
};

export default function CriminalDefensePage() {
  return (
    <PracticeAreaPage
      title="Houston Criminal Defense"
      intro="Eddie R. Calderon Jr. defends clients facing misdemeanors and select felonies in Houston and nearby Texas courts. He offers clear, honest expectations, prepares cases for negotiation or trial, and draws on insight from prosecution and judicial service."
      commonCharges={[
        "Misdemeanor offenses in municipal and county courts",
        "Select felony matters requiring focused courtroom preparation",
        "Cases impacting employment, licensing, or immigration status",
      ]}
      consequences={[
        "Fines, probation, potential jail exposure depending on the charge",
        "Protective orders, community service, or classes",
        "Long-term record and licensing impact",
      ]}
      howHelps={[
        "Early review of discovery and identification of defenses",
        "Motion practice to challenge evidence where appropriate",
        "Negotiations informed by courtroom experience as prosecutor and associate judge",
        "Straightforward updates so you understand each court setting",
      ]}
      faq={[
        {
          question: "Will my case be dismissed?",
          answer:
            "Dismissals depend on facts, evidence, and law. Eddie will outline realistic options; no guarantees are made.",
        },
        {
          question: "Can you appear for me in court?",
          answer:
            "For many misdemeanor settings, your attorney can appear. Eddie will confirm based on the court and charge.",
        },
        {
          question: "How long will this take?",
          answer:
            "Timelines vary by court and complexity. Eddie sets expectations early and keeps you updated on next steps.",
        },
      ]}
    />
  );
}
