// Home-page symptom guide: each symptom with the procedures used to find and treat its cause. General
// information, not a diagnosis. Between them the symptoms cover every procedure in procedures.ts. Condition and procedure slugs must exist in conditions.ts and procedures.ts.

export type Symptom = {
  id: string;
  label: string;
  /** Short label for the symptom wheel. */
  short: string;
  /** What this symptom can mean, in plain words. */
  explainer: string;
  conditions: string[];
  procedures: string[];
  /** When this symptom should not wait for a routine appointment. */
  urgent?: string;
};

export const symptoms: Symptom[] = [
  {
    id: "heartburn",
    label: "Heartburn and acidity",
    short: "Heartburn & acidity",
    explainer:
      "Burning behind the breastbone, sour burps or upper-abdominal pain that keeps returning often comes from reflux, gastritis or an ulcer. Many people improve with treatment alone; persistent symptoms need the cause found.",
    conditions: ["acid-reflux-gastritis"],
    procedures: ["upper-gi-endoscopy"],
  },
  {
    id: "jaundice",
    label: "Yellow eyes or skin",
    short: "Yellow eyes or skin",
    explainer:
      "Jaundice means bilirubin is building up, because the liver is inflamed or the bile duct is blocked, for example by a stone. Blood tests and a scan usually show which, and a blocked duct can often be cleared endoscopically.",
    conditions: ["bile-duct-stones-jaundice", "pancreatic-biliary-tumours", "cirrhosis-hepatitis"],
    procedures: ["ercp", "endoscopic-ultrasound", "stenting-dilatation"],
    urgent: "Jaundice with fever, shivering or severe pain needs the emergency department the same day.",
  },
  {
    id: "liver-report",
    label: "Fatty liver or abnormal liver tests",
    short: "Fatty liver & liver tests",
    explainer:
      "Fatty liver on an ultrasound or raised liver enzymes on a blood test rarely cause symptoms early on, which is exactly why they deserve a proper look: the stage of liver damage decides the plan.",
    conditions: ["fatty-liver", "cirrhosis-hepatitis"],
    procedures: ["evl-band-ligation"],
  },
  {
    id: "upper-pain",
    label: "Upper-abdominal pain to the back",
    short: "Pain spreading to the back",
    explainer:
      "Pain in the upper abdomen that spreads to the back can come from the pancreas or the gallbladder and bile ducts. Repeated attacks, or a cyst seen on a scan, need specialist assessment.",
    conditions: ["pancreatitis-pancreatic-cysts", "bile-duct-stones-jaundice"],
    procedures: ["endoscopic-ultrasound", "ercp"],
    urgent: "Sudden, severe abdominal pain with vomiting needs the emergency department, not an appointment.",
  },
  {
    id: "swallowing",
    label: "Difficulty swallowing",
    short: "Difficulty swallowing",
    explainer:
      "Food sticking on the way down, pain when swallowing or bringing food back up should always be checked. Causes range from a narrowing or reflux damage to motility problems such as achalasia.",
    conditions: ["swallowing-difficulty-achalasia"],
    procedures: ["upper-gi-endoscopy", "oesophageal-anorectal-manometry", "poem"],
    urgent: "If you cannot swallow your own saliva, go to the emergency department.",
  },
  {
    id: "bowel-change",
    label: "Change in bowel habit or blood in stool",
    short: "Bowel change or bleeding",
    explainer:
      "Diarrhoea that keeps returning, blood or mucus in the stool, or a lasting change in bowel habit can point to inflammatory bowel disease, polyps or other bowel problems. A colonoscopy often gives the answer.",
    conditions: ["inflammatory-bowel-disease", "ibs-constipation-bowel-habits"],
    procedures: ["colonoscopy", "endoscopic-mucosal-resection", "double-balloon-enteroscopy"],
    urgent: "Heavy bleeding, black stools or feeling faint needs the emergency department.",
  },
  {
    id: "bloating",
    label: "Bloating and constipation",
    short: "Bloating & constipation",
    explainer:
      "Bloating, cramps and irregular bowel movements are often irritable bowel syndrome or a problem with how the bowel empties. Warning signs such as weight loss or bleeding are checked first.",
    conditions: ["ibs-constipation-bowel-habits"],
    procedures: ["colonoscopy", "oesophageal-anorectal-manometry"],
  },
];
