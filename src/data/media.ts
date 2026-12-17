import type { DoctorVideo, Guide } from "@/types";

/** The doctor's own introduction video (vertical, 1 min 27 s). */
export const introVideo = {
  src: "/videos/dr-karthik-introduction.mp4",
  poster: "/images/doctor/intro-video-poster.webp",
  title: "Meet Dr Karthikeya",
  duration: "1 min 27 s",
};

/** Patient-education videos featuring the doctor, published by CARE Hospitals. */
export const doctorVideos: DoctorVideo[] = [
  {
    youtubeId: "Qxhk851QKgo",
    title: "Is fatty liver a significant problem?",
    summary:
      "Why fatty liver found on a routine ultrasound deserves a proper medical evaluation rather than being dismissed.",
    takeaway: "Early fatty liver rarely causes pain, so a scan finding is the right moment to act.",
    thumbnail: "/images/videos/fatty-liver-problem.webp",
    source: "CARE Hospitals",
  },
  {
    youtubeId: "GAvNw0T6sfs",
    title: "How do you treat fatty liver?",
    summary:
      "Nutrition, steady weight loss, control of metabolic risk factors and structured follow-up in fatty liver care.",
    takeaway: "Sustained diet change, activity and weight stability are the foundation of treatment.",
    thumbnail: "/images/videos/fatty-liver-treatment.webp",
    source: "CARE Hospitals",
  },
  {
    youtubeId: "hD9l8YC-pE0",
    title: "What are the types of fatty liver?",
    summary:
      "The difference between metabolic fatty liver (MASLD) and alcohol-related fatty liver, and why it changes the plan.",
    takeaway: "Knowing the type of fatty liver sets the right treatment and follow-up.",
    thumbnail: "/images/videos/fatty-liver-types.webp",
    source: "CARE Hospitals",
  },
];

/** Patient guides, checked against NHS and NIDDK patient information (linked on each guide). */
const nhsGastroscopy = { label: "NHS: Gastroscopy", url: "https://www.nhs.uk/tests-and-treatments/gastroscopy/" };
const nhsColonoscopy = { label: "NHS: Colonoscopy", url: "https://www.nhs.uk/tests-and-treatments/colonoscopy/" };
const niddkErcp = {
  label: "NIDDK: Endoscopic retrograde cholangiopancreatography (ERCP)",
  url: "https://www.niddk.nih.gov/health-information/diagnostic-tests/endoscopic-retrograde-cholangiopancreatography",
};
const nhsFattyLiver = {
  label: "NHS: Non-alcoholic fatty liver disease (NAFLD)",
  url: "https://www.nhs.uk/conditions/non-alcoholic-fatty-liver-disease/",
};
const niddkFattyLiver = { label: "NIDDK: NAFLD and NASH", url: "https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash" };

export const guides: Guide[] = [
  {
    slug: "your-first-gastroenterology-consultation",
    title: "What happens at your first gastroenterology consultation",
    excerpt:
      "What to bring, what you will be asked, and how the doctor decides whether you need a test at all.",
    readMinutes: 3,
    image: { src: "/images/guides/consultation-8413178.webp", alt: "A clinician taking notes during a patient consultation" },
    sections: [
      {
        heading: "What to bring",
        body: [
          "Bring earlier prescriptions and a list of every medicine you take, including painkillers, antacids, blood thinners and diabetes medicines.",
          "Bring recent blood reports, especially liver function tests, and any ultrasound, CT or MRI reports and earlier endoscopy or discharge summaries. These often save repeat tests.",
        ],
      },
      {
        heading: "What you will be asked",
        body: [
          "When symptoms started, what makes them better or worse, how they relate to meals and bowel movements, and whether there has been weight loss, bleeding, black stools or yellowing of the eyes.",
          "You can speak in English, Telugu, Hindi or Malayalam.",
        ],
      },
      {
        heading: "Deciding on tests",
        body: [
          "Not every digestive problem needs an endoscopy. When a test is advised, Dr Karthikeya explains what question it will answer, how to prepare and what happens next.",
        ],
      },
    ],
    relatedConditions: ["acid-reflux-gastritis", "ibs-constipation-bowel-habits"],
    sources: [nhsGastroscopy, nhsColonoscopy],
  },
  {
    slug: "endoscopy-eus-ercp-differences",
    title: "Endoscopy, EUS and ERCP: how they differ",
    excerpt:
      "Three procedures that look similar from the outside but answer very different questions.",
    readMinutes: 4,
    image: { src: "/images/guides/endoscopes.webp", alt: "Flexible endoscopes with their lights on, beside biopsy instruments" },
    sections: [
      {
        heading: "Upper GI endoscopy (gastroscopy)",
        body: [
          "A thin, flexible tube with a camera looks at the food pipe, stomach and the first part of the small intestine. It is used for indigestion, difficulty swallowing, stomach pain, vomiting blood or black stools, and can also take biopsies, stop bleeding or widen a narrowing.",
          "The test itself usually takes 15 to 45 minutes.",
        ],
      },
      {
        heading: "Endoscopic ultrasound (EUS)",
        body: [
          "An endoscope with a small ultrasound probe at its tip looks through the wall of the stomach and duodenum at the pancreas, bile ducts and nearby lymph nodes. It is mainly a diagnostic test, and a fine needle can take samples or drain fluid collections during the same procedure.",
        ],
      },
      {
        heading: "ERCP",
        body: [
          "ERCP combines endoscopy with X-rays to find and treat problems of the bile and pancreatic ducts, such as a gallstone stuck in the bile duct. Instruments passed through the scope can remove stones, take samples and place stents.",
          "Because it is usually a treatment rather than a first test, the benefits are weighed against its risks, the most common of which is pancreatitis.",
        ],
      },
    ],
    relatedConditions: ["bile-duct-stones-jaundice", "pancreatitis-pancreatic-cysts"],
    sources: [nhsGastroscopy, niddkErcp],
  },
  {
    slug: "understanding-fatty-liver",
    title: "Understanding fatty liver and its follow-up",
    excerpt:
      "Why an ultrasound grade is only the first clue, and how fibrosis checks guide your care.",
    readMinutes: 3,
    image: { src: "/images/conditions/fibroscan.webp", alt: "Patient having a FibroScan of the liver to measure stiffness" },
    sections: [
      {
        heading: "Context, not panic",
        body: [
          "Fatty liver usually causes no symptoms. It is closely linked to excess weight, type 2 diabetes and high cholesterol, and alcohol can cause it too. Most people only ever have the first stage, simple fat in the liver.",
        ],
      },
      {
        heading: "Looking beyond the ultrasound grade",
        body: [
          "Fatty liver can progress through inflammation (MASH) and scarring (fibrosis) to cirrhosis. Blood tests and a liver stiffness scan such as FibroScan show whether scarring has started, which matters far more than the ultrasound grade.",
        ],
      },
      {
        heading: "What helps",
        body: [
          "Losing weight if you are overweight, a healthy diet and at least 150 minutes of activity a week can reduce liver fat, inflammation and even scarring. Cutting down alcohol and stopping smoking help too.",
        ],
      },
      {
        heading: "Follow-up that tracks progress",
        body: [
          "Regular check-ups show whether the liver is improving. People with fibrosis or cirrhosis need closer specialist follow-up, including checks for varices.",
        ],
      },
    ],
    relatedConditions: ["fatty-liver", "cirrhosis-hepatitis"],
    sources: [nhsFattyLiver, niddkFattyLiver],
  },
  {
    slug: "preparing-for-endoscopy",
    title: "Preparing for an endoscopy or colonoscopy",
    excerpt:
      "Fasting, bowel preparation, medicines and what to expect on the day.",
    readMinutes: 3,
    image: { src: "/images/guides/endoscopy-room.webp", alt: "Endoscopy room with the video endoscope stack and an examination couch" },
    sections: [
      {
        heading: "Before the day",
        body: [
          "Tell the team about blood thinners, aspirin, diabetes medicines and allergies. Do not stop any medicine unless you are advised to.",
          "For colonoscopy, take the bowel preparation exactly as instructed and follow the diet advice for the days before. Diarrhoea usually starts a few hours after the first dose, so stay near a toilet. A clean bowel is the biggest factor in a good examination.",
        ],
      },
      {
        heading: "On the day",
        body: [
          "For a gastroscopy, stop eating at least 6 hours before; small sips of water may be allowed. A gastroscopy takes 15 to 45 minutes and a colonoscopy 30 to 45 minutes, but plan for a few hours at the hospital.",
          "If you are having sedation, bring someone who can take you home.",
        ],
      },
      {
        heading: "Afterwards",
        body: [
          "After sedation, do not drive, drink alcohol, operate machinery or sign important documents for 24 hours, and have someone stay with you. Mild bloating or cramps after a colonoscopy usually settle within a few hours. Biopsy results are discussed at your follow-up visit.",
        ],
      },
    ],
    relatedConditions: ["acid-reflux-gastritis", "inflammatory-bowel-disease"],
    sources: [nhsGastroscopy, nhsColonoscopy],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
