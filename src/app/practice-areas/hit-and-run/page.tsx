import PracticeAreaPage from "@/components/PracticeAreaPage";

export const metadata = {
  title: "Houston Hit & Run Defense | Calderon Law Firm",
  description:
    "Representation for hit-and-run and leaving the scene charges in Houston, focusing on obligations, negotiations, and courtroom defense.",
};

export default function HitAndRunPage() {
  return (
    <PracticeAreaPage
      title="Hit & Run / Leaving the Scene"
      intro="Eddie R. Calderon Jr. advises clients accused of leaving the scene of an accident or failing to stop. He addresses reporting obligations, potential civil exposure, and defense strategies tailored to the facts."
      commonCharges={[
        "Leaving the scene of an accident involving property damage",
        "Failure to stop and give information",
        "Charges paired with traffic violations or warrants",
      ]}
      consequences={[
        "Fines, probation, possible jail exposure depending on circumstances",
        "License points or suspension and increased insurance costs",
        "Civil liability exposure for damages",
      ]}
      howHelps={[
        "Reviews reports, witness statements, and any video evidence",
        "Advises on reporting obligations and coordination with insurers",
        "Negotiates with prosecutors and prepares for hearings or trial as needed",
        "Sets expectations and keeps communication clear about next court dates",
      ]}
      faq={[
        {
          question: "Should I speak to insurance before hiring a lawyer?",
          answer:
            "Consult with your attorney first when possible. Eddie can advise on communication with insurers and the court.",
        },
        {
          question: "Will my license be suspended?",
          answer:
            "License consequences depend on the charge and outcome. Eddie will explain potential impacts and steps to mitigate them.",
        },
        {
          question: "Can you resolve this without me appearing?",
          answer:
            "Appearance rules vary by court. Eddie will let you know when you must attend and when he can appear for you.",
        },
      ]}
    />
  );
}
