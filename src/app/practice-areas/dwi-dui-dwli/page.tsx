import PracticeAreaPage from "@/components/PracticeAreaPage";

export const metadata = {
  title: "Houston DWI & DUI Defense Attorney | Calderon Law Firm",
  description:
    "Defense for DWI, DUI, and driving while license invalid (DWLI) charges in Houston and surrounding Texas courts.",
};

export default function DwiDuiDwliPage() {
  return (
    <PracticeAreaPage
      title="Houston DWI / DUI / DWLI Defense"
      intro="Eddie R. Calderon Jr. represents clients charged with alcohol- and drug-related driving offenses, including driving while license invalid. He guides clients through court dates, ALR issues, and the collateral effects on work and licenses."
      commonCharges={[
        "First or repeat DWI/DUI arrests",
        "Driving while license invalid or suspended (DWLI)",
        "Breath or blood test cases; refusal situations",
      ]}
      consequences={[
        "License suspension, ignition interlock, fines, and potential jail time depending on history and facts",
        "Employment and professional licensing impact",
        "Higher insurance costs and long-term record concerns",
      ]}
      howHelps={[
        "Reviews stop, testing procedures, and reports for legal challenges",
        "Advises on ALR and license issues; explores occupational license options when available",
        "Negotiates with prosecutors and prepares for hearings or trial when needed",
        "Provides clear expectations about timelines and next court dates",
      ]}
      faq={[
        {
          question: "What should I do about my license after a DWI arrest?",
          answer:
            "Act quickly. Deadlines apply for challenging suspensions. Eddie will outline options based on your paperwork and timing.",
        },
        {
          question: "Do I have to install an interlock device?",
          answer:
            "Requirements depend on your charge, history, and court orders. Eddie will explain what the court is likely to require.",
        },
        {
          question: "Will my case go to trial?",
          answer:
            "Many cases resolve before trial. Eddie prepares for hearings and negotiations first, and advises if trial is in your best interest.",
        },
      ]}
    />
  );
}
