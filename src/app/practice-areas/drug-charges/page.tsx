import PracticeAreaPage from "@/components/PracticeAreaPage";

export const metadata = {
  title: "Houston Drug Charge Defense | Calderon Law Firm",
  description:
    "Defense for drug possession and related offenses in Houston, focused on negotiations, motions, and court strategy.",
};

export default function DrugChargesPage() {
  return (
    <PracticeAreaPage
      title="Drug Charge Defense"
      intro="Eddie R. Calderon Jr. defends clients facing drug possession and related charges. He evaluates searches, stops, and evidence handling to identify defenses and negotiates with an eye on minimizing long-term impact."
      commonCharges={[
        "Possession of controlled substances or drug paraphernalia",
        "Marijuana and other narcotics-related offenses",
        "Cases tied to traffic stops or searches",
      ]}
      consequences={[
        "Fines, probation, potential jail exposure depending on quantity and history",
        "Driver's license implications and record consequences",
        "Collateral effects on employment and housing",
      ]}
      howHelps={[
        "Reviews basis for stops, searches, and evidence handling",
        "Pursues motions to suppress where appropriate",
        "Negotiates resolutions or prepares for trial based on the case posture",
        "Keeps clients informed about realistic options and timelines",
      ]}
      faq={[
        {
          question: "Can this charge be reduced or dismissed?",
          answer:
            "Outcomes depend on evidence, facts, and the court. Eddie will review and explain realistic options; no guarantees are made.",
        },
        {
          question: "What if the search was questionable?",
          answer:
            "Search legality is critical. Eddie examines the stop and search to determine whether a motion to suppress is appropriate.",
        },
        {
          question: "Will I lose my license?",
          answer:
            "License consequences depend on the charge and outcome. Eddie will explain potential impacts and ways to mitigate them.",
        },
      ]}
    />
  );
}
