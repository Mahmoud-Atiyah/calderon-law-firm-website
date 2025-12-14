import PracticeAreaPage from "@/components/PracticeAreaPage";

export const metadata = {
  title: "Houston Prostitution Defense | Calderon Law Firm",
  description:
    "Discreet defense for prostitution-related charges in Houston with focus on minimizing long-term impact.",
};

export default function ProstitutionPage() {
  return (
    <PracticeAreaPage
      title="Prostitution Offense Defense"
      intro="Eddie R. Calderon Jr. handles prostitution-related charges discreetly, focusing on minimizing long-term consequences to employment, licensing, and reputation while guiding clients through negotiations and court requirements."
      commonCharges={[
        "Prostitution-related arrests and citations",
        "Sting operation cases in municipal courts",
        "Related misdemeanors charged alongside prostitution counts",
      ]}
      consequences={[
        "Fines, probation, and potential jail exposure depending on history",
        "Mandatory classes, community service, or other court conditions",
        "Record impact affecting employment and licensing",
      ]}
      howHelps={[
        "Explains court appearances and what to expect",
        "Negotiates with prosecutors where appropriate and prepares for hearings",
        "Focuses on resolutions that reduce long-term record impact when available",
        "Keeps communication discreet and respectful throughout the case",
      ]}
      faq={[
        {
          question: "Will this stay off my record?",
          answer:
            "Options depend on the facts, court, and history. Eddie will outline realistic paths without promising results.",
        },
        {
          question: "Do I need to appear in person?",
          answer:
            "Appearance rules vary by court and charge. Eddie will advise if he can appear for you or if you must attend.",
        },
        {
          question: "Can this affect my job or license?",
          answer:
            "Yes, a conviction can have collateral effects. Eddie will discuss strategies aimed at minimizing those risks.",
        },
      ]}
    />
  );
}
