import PracticeAreaPage from "@/components/PracticeAreaPage";

export const metadata = {
  title: "Houston Theft, Hot Checks & Robbery Defense | Calderon Law Firm",
  description:
    "Defense for theft, hot check, and robbery-related charges in Houston municipal and county courts.",
};

export default function TheftHotChecksRobberyPage() {
  return (
    <PracticeAreaPage
      title="Theft / Hot Checks / Robbery Defense"
      intro="Eddie R. Calderon Jr. represents clients facing theft, hot check, and robbery-related allegations. He focuses on protecting your record and reducing exposure to penalties while preparing for negotiation or trial."
      commonCharges={[
        "Misdemeanor theft and shoplifting allegations",
        "Hot checks and related financial offenses",
        "Robbery-related accusations in select cases",
      ]}
      consequences={[
        "Restitution, fines, probation, or potential jail exposure depending on charge level",
        "Record impact that can affect employment and licensing",
        "Financial consequences and civil demand letters",
      ]}
      howHelps={[
        "Reviews evidence, reports, and surveillance where available",
        "Pursues negotiation, restitution-based resolutions, or pretrial options where appropriate",
        "Prepares for contested hearings or trial when needed",
        "Explains practical next steps and timelines at each stage",
      ]}
      faq={[
        {
          question: "Can I keep this off my record?",
          answer:
            "Outcomes depend on the facts, charge level, and court programs available. Eddie will explain options without guaranteeing results.",
        },
        {
          question: "Do I have to pay restitution?",
          answer:
            "Restitution is common in theft-related cases. Eddie will discuss what the court may require and how it affects negotiations.",
        },
        {
          question: "What should I do if I received a civil demand letter?",
          answer:
            "Do not ignore deadlines. Share the letter with your attorney so it can be addressed alongside the criminal case.",
        },
      ]}
    />
  );
}
