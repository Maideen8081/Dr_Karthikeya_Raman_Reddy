import type { Condition } from "@/types";

// Patient-education copy for each condition. General information only: the doctor reviews every case individually.
export const conditions: Condition[] = [
  {
    slug: "acid-reflux-gastritis",
    name: "Acid reflux, gastritis & ulcers",
    shortName: "Acid reflux & gastritis",
    group: "Digestive",
    summary:
      "Heartburn, acidity, upper-abdominal pain and bloating that keep coming back, including GERD, gastritis, H. pylori infection and peptic ulcers.",
    image: { src: "/images/conditions/ulcer.webp", alt: "Endoscopy view of a peptic ulcer in the stomach antrum" },
    overview: [
      "Acid reflux happens when stomach contents flow back into the food pipe (oesophagus). When it is frequent, it is called gastro-oesophageal reflux disease, or GERD. Gastritis is inflammation of the stomach lining, and a peptic ulcer is a sore in the stomach or the first part of the small intestine.",
      "These problems are common and usually treatable. Long-lasting or severe symptoms deserve a proper assessment, because the same discomfort can come from ulcers, infection with H. pylori, medicines such as painkillers, or less often a more serious condition.",
    ],
    symptoms: [
      "Burning pain behind the breastbone (heartburn)",
      "Sour taste or food coming back into the mouth",
      "Pain or burning in the upper abdomen",
      "Bloating, belching or feeling full quickly",
      "Nausea, or pain that wakes you at night",
      "Chronic cough or hoarse voice from reflux",
    ],
    causes: [
      "Weak lower oesophageal valve or hiatus hernia",
      "H. pylori infection of the stomach",
      "Regular use of painkillers (NSAIDs) or aspirin",
      "Smoking, alcohol, late heavy meals and excess weight",
    ],
    evaluation: [
      "Detailed history of symptoms, meals and medicines",
      "Tests for H. pylori where appropriate",
      "Upper GI endoscopy when symptoms are persistent, severe, or come with warning signs",
      "Biopsy of the stomach lining when needed",
    ],
    treatment: [
      "Practical changes to meal timing, portion size and sleeping position",
      "Acid-reducing medicines for a planned course, not indefinitely by default",
      "Eradication therapy when H. pylori is found, with a test to confirm it has cleared",
      "Review of medicines that irritate the stomach",
      "Endoscopic treatment for bleeding ulcers",
    ],
    whenToSeeDoctor:
      "See a gastroenterologist if acidity lasts more than a few weeks despite medicines, or straight away if you have trouble swallowing, weight loss, vomiting, black stools or vomiting blood.",
    relatedProcedures: ["upper-gi-endoscopy"],
    videos: ["a2p6133EBWQ", "y9iW4Tp5P44"],
    faqs: [
      {
        q: "Can I keep taking antacid tablets every day?",
        a: "Short courses are often fine, but long-term daily use should be reviewed by a doctor. Persistent symptoms may need tests to find the cause rather than more tablets.",
      },
      {
        q: "Do I need an endoscopy for acidity?",
        a: "Not always. Many people improve with treatment alone. Endoscopy is advised when symptoms persist, start later in life, or come with warning signs such as weight loss, bleeding or difficulty swallowing.",
      },
    ],
  },
  {
    slug: "fatty-liver",
    name: "Fatty liver disease (MASLD / NAFLD)",
    shortName: "Fatty liver",
    group: "Liver",
    summary:
      "Fat build-up in the liver found on a routine ultrasound or blood test. Assessed for fibrosis early, and often reversible with steady lifestyle change.",
    image: { src: "/images/conditions/fatty-liver-us.webp", alt: "Ultrasound scan of a fatty right liver lobe, with labels" },
    overview: [
      "Fatty liver means extra fat is stored inside liver cells. It is now one of the most common liver conditions in India and is often found by chance on an ultrasound. The metabolic form is called MASLD (previously NAFLD); fat in the liver can also be caused by alcohol.",
      "Early fatty liver rarely causes pain, which is why it is easy to ignore. In some people it progresses to inflammation and scarring (fibrosis) and, over years, cirrhosis. The aim of a consultation is to find out which stage you are at and what will help most.",
    ],
    symptoms: [
      "Usually no symptoms at all",
      "Tiredness or a dull ache in the upper-right abdomen",
      "Raised liver enzymes (SGOT/SGPT) on blood tests",
      "Fatty liver grade reported on ultrasound",
    ],
    causes: [
      "Excess weight, especially around the waist",
      "Type 2 diabetes or pre-diabetes",
      "High cholesterol or triglycerides",
      "Alcohol intake",
      "Some medicines and rapid weight changes",
    ],
    evaluation: [
      "Liver function tests and tests for hepatitis B and C",
      "Blood sugar, cholesterol and other metabolic markers",
      "Non-invasive fibrosis scores and liver stiffness assessment (such as FibroScan) where available",
      "Ultrasound review, and further imaging only when needed",
    ],
    treatment: [
      "A realistic plan for gradual weight loss of 7–10% where needed",
      "Diet changes: fewer refined carbohydrates, sugary drinks and fried food",
      "Regular physical activity",
      "Control of diabetes, blood pressure and cholesterol",
      "Stopping alcohol when it contributes",
      "Scheduled follow-up to check that the liver is improving",
    ],
    whenToSeeDoctor:
      "Book a consultation if an ultrasound shows fatty liver, your liver enzymes are raised, or you have diabetes or obesity with any liver finding.",
    relatedProcedures: [],
    videos: ["uTWES2pnSso", "Qxhk851QKgo", "GAvNw0T6sfs", "hD9l8YC-pE0"],
    faqs: [
      {
        q: "Is fatty liver serious?",
        a: "It can be. Many people never develop liver damage, but some develop scarring without symptoms. A specialist assessment tells you which group you are in.",
      },
      {
        q: "Can fatty liver be reversed?",
        a: "Early fatty liver often improves a great deal with sustained weight loss, diet change, exercise and control of diabetes. Dr Karthikeya explains this in his CARE Hospitals videos on the Media page.",
      },
    ],
  },
  {
    slug: "cirrhosis-hepatitis",
    name: "Liver cirrhosis & chronic hepatitis B and C",
    shortName: "Cirrhosis & hepatitis",
    group: "Liver",
    summary:
      "Long-term care for chronic hepatitis B and C, cirrhosis and portal hypertension, including surveillance and variceal band ligation.",
    image: { src: "/images/conditions/cirrhosis.webp", alt: "Illustration of a normal liver beside a scarred, nodular liver with cirrhosis" },
    overview: [
      "Chronic hepatitis B and C are viral infections that can quietly inflame the liver for years. Cirrhosis is advanced scarring of the liver from any long-term cause, including viral hepatitis, alcohol and fatty liver.",
      "Modern medicines control hepatitis B very well and cure most hepatitis C. In cirrhosis, regular follow-up helps prevent complications such as bleeding from enlarged veins (varices), fluid build-up and liver cancer, or catch them early.",
    ],
    symptoms: [
      "Often none in the early stages",
      "Tiredness, poor appetite and weight loss",
      "Yellowing of the eyes or skin (jaundice)",
      "Swelling of the abdomen or legs",
      "Easy bruising, confusion or drowsiness",
      "Vomiting blood or black stools from varices",
    ],
    causes: [
      "Hepatitis B or C infection",
      "Long-term alcohol use",
      "Fatty liver disease that has progressed",
      "Autoimmune and inherited liver diseases",
    ],
    evaluation: [
      "Viral load and liver function tests",
      "Ultrasound and liver stiffness assessment",
      "Upper GI endoscopy to check for varices",
      "Regular surveillance scans for early detection of liver cancer",
    ],
    treatment: [
      "Antiviral medicines for hepatitis B and C",
      "Medicines to lower portal pressure",
      "Endoscopic variceal band ligation (EVL) to treat or prevent variceal bleeding",
      "Nutrition advice and management of fluid build-up",
      "Coordinated referral for transplant assessment when needed",
    ],
    whenToSeeDoctor:
      "See a hepatologist if you test positive for hepatitis B or C, or have been told you have cirrhosis. Go to emergency immediately if you vomit blood, pass black stools or become confused.",
    relatedProcedures: ["evl-band-ligation", "upper-gi-endoscopy"],
    faqs: [
      {
        q: "Can hepatitis C be cured?",
        a: "Yes, in most people. Current oral antiviral courses of a few months clear the virus in the large majority of patients.",
      },
      {
        q: "Does hepatitis B need lifelong treatment?",
        a: "Not everyone with hepatitis B needs medicines, but everyone needs monitoring. Your doctor decides on treatment from your blood tests and liver assessment.",
      },
    ],
  },
  {
    slug: "bile-duct-stones-jaundice",
    name: "Bile duct stones & obstructive jaundice",
    shortName: "Bile duct stones & jaundice",
    group: "Pancreas & bile duct",
    summary:
      "Stones or narrowing in the bile duct that cause jaundice, pain or infection, often treated without surgery through ERCP.",
    image: { src: "/images/conditions/ercp-stones.webp", alt: "ERCP X-ray showing the endoscope and contrast in the bile ducts" },
    overview: [
      "Bile flows from the liver through the bile ducts into the intestine. When a gallstone slips into the bile duct, or the duct narrows, bile backs up and causes jaundice, pain and sometimes a serious infection called cholangitis.",
      "Most bile duct blockages can be cleared from the inside with ERCP, an endoscopic procedure, without an operation. Endoscopic ultrasound helps find small stones and assess the cause of a narrowing.",
    ],
    symptoms: [
      "Yellow eyes or skin",
      "Dark urine and pale stools",
      "Pain in the upper-right abdomen",
      "Fever with chills",
      "Itching all over the body",
    ],
    causes: [
      "Gallstones that move into the bile duct",
      "Benign narrowing (strictures) after surgery or inflammation",
      "Tumours of the bile duct, pancreas or ampulla",
    ],
    evaluation: [
      "Liver function tests",
      "Ultrasound, MRCP or CT scan",
      "Endoscopic ultrasound (EUS) for small stones and unclear narrowings",
    ],
    treatment: [
      "ERCP to remove stones and restore bile flow",
      "Plastic or metal stents across narrowings",
      "Tissue sampling to find the cause of a stricture",
      "Antibiotics and urgent drainage when infection is present",
      "Referral for gallbladder removal when advised",
    ],
    whenToSeeDoctor:
      "Jaundice always needs medical review. Jaundice with fever and chills is an emergency: go to the nearest hospital straight away.",
    relatedProcedures: ["ercp", "endoscopic-ultrasound", "stenting-dilatation"],
    faqs: [
      {
        q: "Do bile duct stones need surgery?",
        a: "Stones in the bile duct are usually removed with ERCP, without surgery. If you also have gallbladder stones, removing the gallbladder may be advised afterwards to prevent recurrence.",
      },
      {
        q: "Is painless jaundice a concern?",
        a: "Yes. Jaundice without pain should be investigated promptly, as it can be a sign of a narrowing that needs careful assessment.",
      },
    ],
  },
  {
    slug: "pancreatitis-pancreatic-cysts",
    name: "Pancreatitis & pancreatic cysts",
    shortName: "Pancreatitis & cysts",
    group: "Pancreas & bile duct",
    summary:
      "Acute and chronic pancreatitis, pancreatic fluid collections and cysts, assessed with EUS and treated with minimally invasive techniques.",
    image: { src: "/images/conditions/pancreatitis.webp", alt: "3D illustration of an inflamed pancreas, with a gallstone blocking the duct" },
    overview: [
      "The pancreas makes digestive enzymes and insulin. Pancreatitis is inflammation of the pancreas. Acute pancreatitis comes on suddenly and can be severe; chronic pancreatitis causes repeated pain, poor digestion and sometimes diabetes.",
      "Pancreatic cysts are often found by chance on scans. Most are harmless, but some need monitoring or treatment. Endoscopic ultrasound gives a close view of the pancreas and can sample fluid or tissue when needed.",
    ],
    symptoms: [
      "Severe upper-abdominal pain that spreads to the back",
      "Nausea and vomiting",
      "Oily, foul-smelling stools and weight loss (chronic pancreatitis)",
      "New diabetes",
      "Often no symptoms with small cysts",
    ],
    causes: [
      "Gallstones",
      "Alcohol",
      "Very high triglycerides or calcium",
      "Some medicines, inherited and autoimmune causes",
    ],
    evaluation: [
      "Blood tests for pancreatic enzymes",
      "CT or MRI of the pancreas",
      "Endoscopic ultrasound with fluid or tissue sampling when required",
    ],
    treatment: [
      "Hospital care with fluids, pain control and nutrition in acute pancreatitis",
      "ERCP when a gallstone is blocking the duct",
      "EUS-guided drainage of infected or large fluid collections",
      "Enzyme supplements and pain management in chronic pancreatitis",
      "A follow-up plan for pancreatic cysts based on their type and size",
    ],
    whenToSeeDoctor:
      "Severe abdominal pain spreading to the back with vomiting needs emergency care. Book a consultation if a scan has shown a pancreatic cyst or you have repeated episodes of pain.",
    relatedProcedures: ["endoscopic-ultrasound", "ercp"],
    faqs: [
      {
        q: "Are pancreatic cysts cancer?",
        a: "Most are not. Some types carry a risk of change over time, so the right follow-up depends on what the cyst looks like on EUS or MRI.",
      },
      {
        q: "Can pancreatitis come back?",
        a: "It can, especially if the cause such as gallstones or alcohol continues. Finding and treating the cause is the main way to prevent another attack.",
      },
    ],
  },
  {
    slug: "pancreatic-biliary-tumours",
    name: "Pancreatic & bile duct tumours: evaluation",
    shortName: "Pancreatic & bile duct tumours",
    // The page covers evaluation; surgery and cancer treatment are planned with other teams.
    metaTitle: "Pancreatic & bile duct tumour evaluation in Hyderabad",
    group: "Pancreas & bile duct",
    summary:
      "A mass, narrowing or painless jaundice found on a scan, evaluated with EUS-guided sampling and ERCP, with stenting to relieve blockage and referral for surgery or oncology.",
    image: { src: "/images/conditions/klatskin.webp", alt: "X-ray during ERCP showing a tumour narrowing the bile ducts where they join (Klatskin tumour)" },
    overview: [
      "Tumours of the pancreas, bile duct (cholangiocarcinoma), gallbladder or ampulla are often found because of jaundice, weight loss or an unexpected finding on a scan. Not every lump or narrowing is cancer, and an accurate diagnosis decides the right next step.",
      "The gastroenterologist's role is evaluation: a close look with endoscopic ultrasound (EUS), a tissue sample for diagnosis, and staging. When a tumour blocks the bile duct or the outlet of the stomach, a stent placed endoscopically can relieve jaundice and help you eat again. Surgery, chemotherapy and radiotherapy are planned together with the surgical and oncology teams.",
    ],
    symptoms: [
      "Jaundice, often without pain",
      "Itching, dark urine and pale stools",
      "Unexplained weight loss or loss of appetite",
      "Upper-abdominal or back pain",
      "New diabetes in later life",
      "Vomiting after meals from a blocked stomach outlet",
    ],
    causes: [
      "Smoking",
      "Long-standing chronic pancreatitis",
      "Some types of pancreatic cyst",
      "Family history or inherited syndromes",
      "Diabetes and excess weight",
    ],
    evaluation: [
      "Blood tests, including liver function and tumour markers such as CA 19-9",
      "Contrast CT or MRI / MRCP of the pancreas and bile ducts",
      "Endoscopic ultrasound (EUS) with fine-needle sampling for a tissue diagnosis",
      "ERCP with brushings or biopsy of a bile duct narrowing",
    ],
    treatment: [
      "Metal stent placement at ERCP to relieve jaundice",
      "Duodenal stenting when the stomach outlet is blocked",
      "EUS-guided drainage when ERCP is not possible",
      "EUS-guided coeliac plexus block for pain, in selected patients",
      "Coordinated referral for surgery, chemotherapy or radiotherapy",
    ],
    whenToSeeDoctor:
      "Painless jaundice, weight loss you cannot explain, or a pancreatic mass or duct narrowing on a scan should be assessed by a gastroenterologist without delay.",
    relatedProcedures: ["endoscopic-ultrasound", "ercp", "stenting-dilatation"],
    faqs: [
      {
        q: "Does a mass on the pancreas always mean cancer?",
        a: "No. Some masses are inflammation, benign tumours or cysts. EUS with a tissue sample is usually the most reliable way to find out.",
      },
      {
        q: "Will the gastroenterologist treat the cancer?",
        a: "The gastroenterologist confirms the diagnosis, relieves blockages with stents and coordinates care. Surgery, chemotherapy and radiotherapy are given by the surgical and oncology teams.",
      },
    ],
  },
  {
    slug: "swallowing-difficulty-achalasia",
    name: "Swallowing difficulty & achalasia",
    shortName: "Swallowing & achalasia",
    group: "Swallowing & motility",
    summary:
      "Food sticking, regurgitation or chest discomfort when swallowing. Assessed with endoscopy and manometry; POEM for suitable patients with achalasia.",
    image: { src: "/images/conditions/achalasia.webp", alt: "Achalasia: endoscopy view of the oesophagus and a barium swallow X-ray with a narrowed lower end" },
    overview: [
      "Difficulty swallowing (dysphagia) always deserves investigation. It may be caused by a narrowing, inflammation, or a problem with how the muscles of the food pipe squeeze and relax.",
      "Achalasia is a condition where the muscle at the lower end of the oesophagus does not relax, so food and liquid struggle to pass into the stomach. Oesophageal manometry confirms the diagnosis, and POEM is an incision-free endoscopic treatment.",
    ],
    symptoms: [
      "Food or liquid feeling stuck in the chest",
      "Bringing back undigested food",
      "Chest pain or discomfort while eating",
      "Coughing at night or when lying flat",
      "Unintended weight loss",
    ],
    causes: [
      "Achalasia and other oesophageal motility disorders",
      "Strictures from long-standing reflux",
      "Eosinophilic oesophagitis",
      "Tumours of the oesophagus",
    ],
    evaluation: [
      "Upper GI endoscopy to look at the lining",
      "High-resolution oesophageal manometry to measure muscle pressure",
      "Barium swallow study when needed",
    ],
    treatment: [
      "Endoscopic dilatation of strictures",
      "POEM (peroral endoscopic myotomy) for suitable patients with achalasia",
      "Medicines for reflux-related or inflammatory causes",
      "Removal of food or objects stuck in the oesophagus",
    ],
    whenToSeeDoctor:
      "See a gastroenterologist for any new or worsening difficulty swallowing. If food is completely stuck and you cannot swallow saliva, go to emergency.",
    relatedProcedures: ["poem", "oesophageal-anorectal-manometry", "upper-gi-endoscopy", "stenting-dilatation"],
    faqs: [
      {
        q: "Is POEM surgery?",
        a: "POEM is done through the mouth with an endoscope, with no cuts on the chest or abdomen. It is performed under anaesthesia and usually needs a short hospital stay.",
      },
      {
        q: "Why is manometry needed if my endoscopy was normal?",
        a: "Endoscopy shows the lining, while manometry shows how the muscles work. Motility problems such as achalasia can look normal on endoscopy.",
      },
    ],
  },
  {
    slug: "inflammatory-bowel-disease",
    name: "Inflammatory bowel disease (ulcerative colitis & Crohn's)",
    shortName: "IBD: colitis & Crohn's",
    group: "Bowel",
    summary:
      "Long-term care for ulcerative colitis and Crohn's disease: diagnosis by colonoscopy and biopsy, then treatment that keeps the disease quiet.",
    image: { src: "/images/conditions/ulcerative-colitis.webp", alt: "Colonoscopy view of an inflamed colon in ulcerative colitis" },
    overview: [
      "Inflammatory bowel disease (IBD) is a long-term condition where the immune system inflames the gut. Ulcerative colitis affects the large intestine, while Crohn's disease can affect any part of the digestive tract.",
      "IBD is managed, not cured, but with the right treatment most people stay well and live normal lives. Regular follow-up helps adjust treatment before flares become severe.",
    ],
    symptoms: [
      "Diarrhoea lasting more than a few weeks",
      "Blood or mucus in the stools",
      "Abdominal pain and cramping",
      "Urgency to pass stools, including at night",
      "Weight loss, tiredness or anaemia",
    ],
    causes: [
      "An abnormal immune response in the gut",
      "Family history",
      "Environmental triggers, including smoking for Crohn's disease",
    ],
    evaluation: [
      "Blood and stool tests, including faecal calprotectin",
      "Colonoscopy with biopsies",
      "CT or MR enterography and capsule or balloon enteroscopy for the small bowel",
    ],
    treatment: [
      "Medicines that calm inflammation and keep IBD in remission",
      "Immunomodulators and biologic therapies when needed",
      "Nutrition support and treatment of anaemia",
      "Surveillance colonoscopy for long-standing colitis",
    ],
    whenToSeeDoctor:
      "See a gastroenterologist for diarrhoea lasting more than three or four weeks, or any blood in the stools.",
    relatedProcedures: ["colonoscopy", "double-balloon-enteroscopy"],
    faqs: [
      {
        q: "Is IBD the same as IBS?",
        a: "No. IBS affects how the gut works but causes no inflammation or damage. IBD causes visible inflammation that is seen at colonoscopy and needs specific treatment.",
      },
      {
        q: "Will I need surgery for IBD?",
        a: "Most people are managed with medicines. Surgery is considered only for complications or when medicines do not control the disease.",
      },
    ],
  },
  {
    slug: "ibs-constipation-bowel-habits",
    name: "IBS, constipation & changes in bowel habit",
    shortName: "IBS & constipation",
    group: "Bowel",
    summary:
      "Bloating, cramps, constipation or loose stools that affect daily life, with tests chosen to rule out serious causes and a clear plan.",
    image: { src: "/images/pexels-5938368.webp", alt: "Woman curled up on a sofa holding her stomach in pain" },
    overview: [
      "Irritable bowel syndrome (IBS) is a common condition where the gut is more sensitive and moves differently, causing pain, bloating and changes in bowel habit. It does not damage the intestine, but it can strongly affect quality of life.",
      "Long-standing constipation can be due to diet, medicines, slow bowel movement or a problem with the pelvic floor muscles. Anorectal manometry helps when standard treatment has not worked.",
    ],
    symptoms: [
      "Abdominal pain that eases after passing stools",
      "Bloating and wind",
      "Constipation, diarrhoea or both",
      "Straining or a feeling of incomplete emptying",
    ],
    causes: [
      "Gut sensitivity and altered gut–brain signalling",
      "Diet, fluid intake and stress",
      "Previous gut infection",
      "Pelvic floor dysfunction in some people with constipation",
    ],
    evaluation: [
      "History and examination to look for warning signs",
      "Blood and stool tests",
      "Colonoscopy when age or symptoms call for it",
      "Anorectal manometry for difficult constipation",
    ],
    treatment: [
      "Diet guidance, including fibre and low-FODMAP approaches",
      "Medicines targeted to the main symptom",
      "Biofeedback for pelvic floor problems",
      "A clear explanation of what is happening, which itself helps many patients",
    ],
    whenToSeeDoctor:
      "See a doctor if symptoms are new after the age of 45, or come with blood in the stools, weight loss, anaemia or a family history of bowel cancer.",
    relatedProcedures: ["colonoscopy", "oesophageal-anorectal-manometry"],
    faqs: [
      {
        q: "Does IBS turn into cancer?",
        a: "No. IBS does not increase the risk of bowel cancer. New symptoms in older age or warning signs are still checked carefully.",
      },
    ],
  },
];

export const getCondition = (slug: string) => conditions.find((c) => c.slug === slug);

// Dedicated homepage card imagery. See credits.ts for sources and licences.
export const conditionCardImages: Record<string, { photo: string; inset: string }> = {
  "acid-reflux-gastritis": {
    photo: "/images/condition-cards/gastritis.webp",
    inset: "/images/condition-cards/reflux.webp",
  },
  "fatty-liver": {
    photo: "/images/condition-cards/steatosis.webp",
    inset: "/images/condition-cards/liver-ultrasound.webp",
  },
  "cirrhosis-hepatitis": {
    photo: "/images/condition-cards/cirrhosis.webp",
    inset: "/images/condition-cards/cirrhosis-ct.webp",
  },
  "bile-duct-stones-jaundice": {
    photo: "/images/condition-cards/duct-stones.webp",
    inset: "/images/condition-cards/gallstones.webp",
  },
  "pancreatitis-pancreatic-cysts": {
    photo: "/images/condition-cards/pseudocyst.webp",
    inset: "/images/condition-cards/pancreas.webp",
  },
  "pancreatic-biliary-tumours": {
    photo: "/images/condition-cards/pancreatic-tumour-ct.webp",
    inset: "/images/condition-cards/pancreatic-tumour-us.webp",
  },
  "swallowing-difficulty-achalasia": {
    photo: "/images/condition-cards/achalasia.webp",
    inset: "/images/condition-cards/oesophagus.webp",
  },
  "inflammatory-bowel-disease": {
    photo: "/images/condition-cards/ileitis.webp",
    inset: "/images/insets/colon.webp",
  },
  "ibs-constipation-bowel-habits": {
    photo: "/images/condition-cards/constipation.webp",
    inset: "/images/condition-cards/abdominal-pain.webp",
  },
};
