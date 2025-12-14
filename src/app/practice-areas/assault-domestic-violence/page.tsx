import PracticeAreaPage from "@/components/PracticeAreaPage";

export const metadata = {
  title: "Houston Assault & Domestic Violence Defense | Calderon Law Firm",
  description:
    "Defense for assault and domestic violence allegations in Houston with respectful communication and careful courtroom preparation.",
};

export default function AssaultDomesticViolencePage() {
  return (
    <PracticeAreaPage
      title="Assault & Domestic Violence Defense"
      intro="Eddie R. Calderon Jr. handles assault and domestic violence accusations with discretion and respect. He addresses protective order issues, investigates the facts, and prepares for negotiation or trial based on your goals and the evidence."
      commonCharges={[
        "Assault involving family or household members",
        "Assault allegations in public or workplace settings",
        "Cases involving protective or restraining orders",
      ]}
      consequences={[
        "Protective orders and no-contact conditions",
        "Impact on employment, housing, and firearm rights",
        "Jail exposure and long-term record concerns",
      ]}
      howHelps={[
        "Reviews reports, statements, and evidence for inconsistencies",
        "Advises on protective order hearings and compliance",
        "Negotiates where appropriate and prepares for trial when needed",
        "Keeps communication clear and respectful throughout the process",
      ]}
      faq={[
        {
          question: "Do I have to move out or avoid contact?",
          answer:
            "Follow any court orders strictly. Eddie will explain conditions and options related to protective orders.",
        },
        {
          question: "Will the case be dismissed if the other person wants to drop it?",
          answer:
            "The State decides whether to proceed. Eddie will address the evidence with prosecutors and discuss possible outcomes.",
        },
        {
          question: "Can this affect my gun rights?",
          answer:
            "Assault and family-violence findings can impact firearm rights. Eddie will explain potential consequences and strategies.",
        },
      ]}
    />
  );
}
