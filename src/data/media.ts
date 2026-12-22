import type { Guide } from "@/types";

/*
 * Patient guides, checked against NHS and NIDDK patient information (linked at the end of each guide).
 * Each guide covers its own ground: preparation details live only in "Preparing for an endoscopy",
 * the differences between tests only in "Endoscopy, EUS and ERCP", so the guides link to each other
 * instead of repeating. FAQs here are not repeated from the site FAQ (src/data/faqs.ts) or the
 * condition pages.
 */
const nhsGastroscopy = { label: "NHS: Gastroscopy", url: "https://www.nhs.uk/tests-and-treatments/gastroscopy/" };
const nhsColonoscopy = { label: "NHS: Colonoscopy", url: "https://www.nhs.uk/tests-and-treatments/colonoscopy/" };
const nhsStomachAche = { label: "NHS: Stomach ache and abdominal pain", url: "https://www.nhs.uk/conditions/stomach-ache/" };
const niddkUpperEndoscopy = {
  label: "NIDDK: Upper GI endoscopy",
  url: "https://www.niddk.nih.gov/health-information/diagnostic-tests/upper-gi-endoscopy",
};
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
    category: "Your visit",
    title: "Your first gastroenterology consultation: what to expect",
    excerpt: "What to bring, what you will be asked, and how the doctor decides whether you need a test at all.",
    image: { src: "/images/guides/consultation-8413178.webp", alt: "A clinician taking notes during a patient consultation" },
    takeaways: [
      "Bring every report and a full list of your medicines. Earlier results often save you a repeat test.",
      "How and when your symptoms started guides the plan more than any single test.",
      "If a test is needed, you will be told what it should answer and how to prepare for it.",
    ],
    intro:
      "Most people come to a first gastroenterology visit with some worry and a folder of reports. Knowing how the consultation runs helps you use the time well and leave with a clear plan.",
    sections: [
      {
        heading: "Before you come",
        points: [
          {
            lead: "Medicines",
            text: "a list of everything you take, including painkillers, antacids, blood thinners such as aspirin or clopidogrel, diabetes medicines and supplements. A photo of the strips works too.",
          },
          {
            lead: "Reports",
            text: "recent blood tests (especially liver function tests), ultrasound, CT or MRI reports, and any earlier endoscopy, biopsy or discharge summaries.",
          },
          {
            lead: "Your symptoms",
            text: "when they started, how often they come, whether they are linked to meals or bowel movements, and any change in weight.",
          },
          { lead: "Your questions", text: "write them down, so nothing is forgotten in the room." },
        ],
        callouts: [
          {
            tone: "tip",
            title: "Keep a short symptom diary",
            body: "For a week or two before the visit, note what you ate, when symptoms came on and how your bowels were. Patterns show up that are easy to forget on the day.",
          },
        ],
      },
      {
        heading: "During the consultation",
        steps: [
          { title: "Your history", text: "You describe your symptoms in your own words, followed by questions about your health, family history, diet and alcohol." },
          { title: "Examination", text: "Your abdomen is examined, gently. Say if any area is tender." },
          { title: "Reviewing your reports", text: "Earlier results are checked first, so tests are not repeated without a reason." },
          { title: "The likely cause", text: "You are told what is most likely going on, and what still needs to be ruled out." },
          { title: "A plan", text: "Treatment, any tests that are needed, and when to come back, explained before you leave." },
        ],
      },
      {
        heading: "How tests are chosen",
        paragraphs: [
          "A test is advised when its result will change what happens next. The usual options, from simplest to most specialised:",
        ],
        points: [
          { lead: "Blood and stool tests", text: "for anaemia, infection, inflammation and liver function." },
          { lead: "Ultrasound or scans", text: "to look at the liver, gallbladder, pancreas and bile ducts from the outside." },
          { lead: "Endoscopy or colonoscopy", text: "to look at the lining of the gut directly and take biopsies." },
          { lead: "Specialised tests", text: "such as EUS, ERCP or manometry, when a specific question needs answering." },
        ],
        callouts: [
          {
            tone: "warning",
            title: "Don't wait for an appointment if you have",
            body: "vomiting blood, black or tarry stools, severe abdominal pain that does not settle, yellow eyes with fever and shivering, or difficulty swallowing even saliva. Go to the nearest emergency department or call 112.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to come fasting?",
        a: "Not for the consultation itself. If a fasting blood test or an endoscopy is planned, you will be told how to prepare for it.",
      },
      {
        q: "Should I stop my medicines before the visit?",
        a: "No. Keep taking them as usual unless a doctor has told you otherwise, and bring the list with you.",
      },
      {
        q: "Can a family member come with me?",
        a: "Yes. A family member can help recall details and remember the plan, which is especially useful for older patients.",
      },
    ],
    videos: [],
    relatedConditions: ["acid-reflux-gastritis", "ibs-constipation-bowel-habits"],
    relatedProcedures: ["upper-gi-endoscopy", "colonoscopy"],
    sources: [nhsStomachAche, nhsGastroscopy],
  },
  {
    slug: "endoscopy-eus-ercp-differences",
    category: "Endoscopy",
    title: "Endoscopy, EUS and ERCP: how they differ",
    excerpt: "Three procedures that look similar from the outside but answer very different questions.",
    image: { src: "/images/guides/endoscopes.webp", alt: "Flexible endoscopes with their lights on, beside biopsy instruments" },
    takeaways: [
      "Endoscopy looks at the inside lining of the food pipe, stomach and duodenum.",
      "EUS uses ultrasound to see through the gut wall to the pancreas, bile ducts and lymph nodes.",
      "ERCP treats blockages of the bile and pancreatic ducts, so its risks are weighed more carefully.",
    ],
    intro:
      "All three procedures use a flexible tube passed through the mouth, with no cuts, so they are easy to confuse. The difference is what each one can see and what it can treat.",
    sections: [
      {
        heading: "At a glance",
        table: {
          columns: ["Endoscopy", "EUS", "ERCP"],
          rows: [
            {
              label: "Looks at",
              cells: ["The lining of the food pipe, stomach and duodenum", "Organs beside the gut: pancreas, bile ducts, lymph nodes", "The bile and pancreatic ducts, using X-rays"],
            },
            {
              label: "Mainly used to",
              cells: ["Find the cause of symptoms and take biopsies", "Assess lumps, cysts and stones, and take samples", "Remove stones and relieve blockages"],
            },
            { label: "Comfort", cells: ["Throat spray, sedation if needed", "Sedation", "Sedation or anaesthesia"] },
          ],
        },
      },
      {
        heading: "Upper GI endoscopy",
        paragraphs: [
          "A thin, flexible tube with a camera and light shows the lining of the food pipe, stomach and first part of the small intestine on a screen. It is the usual first test for persistent indigestion, difficulty swallowing, vomiting blood, black stools or unexplained anaemia.",
        ],
        points: [
          { lead: "Biopsies", text: "small, painless tissue samples, for example to check for H. pylori or coeliac disease." },
          { lead: "Treatment", text: "stopping bleeding, banding varices and widening a narrowing can be done during the same test." },
        ],
      },
      {
        heading: "Endoscopic ultrasound (EUS)",
        paragraphs: [
          "An endoscope with a small ultrasound probe at its tip sits inside the stomach or duodenum, right next to the pancreas and bile ducts. From there it gives far more detailed pictures than an ultrasound done from outside the body.",
        ],
        points: [
          { lead: "Pancreas", text: "checking cysts and lumps, and the cause of unexplained pancreatitis." },
          { lead: "Bile ducts", text: "finding small stones that scans can miss." },
          { lead: "Sampling", text: "a fine needle takes tissue from a lump or lymph node, without surgery." },
          { lead: "Drainage", text: "some fluid collections can be drained through the stomach wall." },
        ],
      },
      {
        heading: "ERCP",
        paragraphs: [
          "ERCP combines endoscopy with X-rays. The scope is passed to where the bile and pancreatic ducts open into the duodenum, dye is injected, and instruments are passed into the ducts to remove stones, take brushings or place a stent across a narrowing.",
          "Because ERCP is a treatment rather than a first test, the diagnosis is usually confirmed first with an MRCP scan or EUS.",
        ],
        callouts: [
          {
            tone: "warning",
            title: "Risks to discuss before ERCP",
            body: "The most common is pancreatitis, which causes abdominal pain after the procedure and usually settles with treatment in hospital. Bleeding, infection and a tear in the gut wall are less common. Your doctor explains how these compare with the benefit in your case.",
          },
          {
            tone: "tip",
            title: "Getting ready",
            body: "Fasting, medicines and going home after sedation work the same way for all three procedures.",
            link: { label: "Preparing for an endoscopy", href: "/patient-education/preparing-for-endoscopy" },
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Will I be asleep?",
        a: "For EUS and ERCP you are given sedation, so most people remember little of the procedure. A routine endoscopy can be done with a throat spray alone, or with sedation if you prefer.",
      },
      {
        q: "Can I go home the same day?",
        a: "Usually, after endoscopy and EUS. After ERCP some people are observed for longer or stay overnight, particularly if they were unwell with jaundice or infection beforehand.",
      },
      {
        q: "Why do I need an MRCP before an ERCP?",
        a: "MRCP is an MRI scan of the bile and pancreatic ducts with no tube and no radiation. It confirms whether a stone or blockage is really there, so that ERCP is done only when treatment is needed.",
      },
    ],
    videos: ["7IoDfob2YHk"],
    relatedConditions: ["bile-duct-stones-jaundice", "pancreatitis-pancreatic-cysts"],
    relatedProcedures: ["upper-gi-endoscopy", "endoscopic-ultrasound", "ercp"],
    sources: [niddkUpperEndoscopy, niddkErcp, nhsGastroscopy],
  },
  {
    slug: "understanding-fatty-liver",
    category: "Liver",
    title: "Understanding fatty liver and its follow-up",
    excerpt: "Why an ultrasound grade is only the first clue, and how fibrosis checks guide your care.",
    image: { src: "/images/conditions/fibroscan.webp", alt: "Patient having a FibroScan of the liver to measure stiffness" },
    takeaways: [
      "The ultrasound grade shows how much fat is in the liver, not how much damage it has caused.",
      "Scarring (fibrosis) is what matters for the future, and it is checked with blood scores and a FibroScan.",
      "Losing 7 to 10% of body weight can reduce liver fat and inflammation, and sometimes scarring.",
    ],
    intro:
      "Fatty liver is often found by chance: \"grade 1 fatty liver\" on an ultrasound done for something else. It is common and usually silent, and on its own the report says little about your risk. Here is how to read it and what follow-up makes sense.",
    sections: [
      {
        heading: "What your ultrasound report means",
        paragraphs: [
          "The grade (1, 2 or 3) describes how bright the liver looks on ultrasound, which reflects how much fat it holds. Ultrasound cannot reliably show inflammation or scarring, so a grade 1 liver can already have scarring and a grade 3 liver may have none.",
        ],
      },
      {
        heading: "The four stages",
        steps: [
          { title: "Simple fatty liver", text: "Fat in the liver cells, without significant inflammation. Most people stay at this stage." },
          { title: "Steatohepatitis (MASH)", text: "The fat triggers inflammation, which can show as raised liver enzymes (SGOT, SGPT)." },
          { title: "Fibrosis", text: "Ongoing inflammation leaves scar tissue, while the liver still works normally." },
          { title: "Cirrhosis", text: "Years of scarring make the liver shrunken and lumpy. This damage is largely permanent." },
        ],
      },
      {
        heading: "How scarring is checked",
        points: [
          {
            lead: "Blood scores",
            text: "such as FIB-4, worked out from your age, liver enzymes and platelet count. A low score makes significant scarring unlikely.",
          },
          {
            lead: "Liver stiffness scan",
            text: "FibroScan measures how stiff the liver is, a sign of scarring. It is painless, takes about 10 minutes, and you may be asked not to eat for a few hours before.",
          },
          { lead: "Liver biopsy", text: "rarely needed, and only when the other tests disagree or another liver disease is suspected." },
        ],
      },
      {
        heading: "What helps the liver",
        points: [
          {
            lead: "Weight",
            text: "losing about 5% of body weight reduces liver fat. Losing 7 to 10% can also reduce inflammation, and sometimes scarring.",
          },
          { lead: "Activity", text: "at least 150 minutes a week, such as brisk walking, helps even before the weight comes off." },
          { lead: "Food", text: "fewer sugary drinks, sweets, refined flour and fried snacks; more vegetables, pulses and whole grains." },
          { lead: "Alcohol", text: "cutting down, or stopping completely if there is scarring." },
          { lead: "Diabetes, blood pressure and cholesterol", text: "keeping them controlled protects the liver as well as the heart." },
        ],
        callouts: [
          {
            tone: "tip",
            title: "Steady, not crash, weight loss",
            body: "Aim for about half to one kilogram a week. Very rapid weight loss can worsen liver inflammation for a time.",
          },
        ],
      },
      {
        heading: "Follow-up that tracks progress",
        paragraphs: [
          "How often you are checked depends on your stage. With no significant scarring, blood tests and a fibrosis score are repeated every one to a few years. With fibrosis, follow-up is closer, usually every 6 to 12 months.",
          "People with cirrhosis need an ultrasound every 6 months to look for liver cancer early, and an endoscopy to check for varices (swollen veins in the food pipe).",
        ],
        callouts: [
          {
            tone: "warning",
            title: "See a doctor promptly if you notice",
            body: "yellowing of the eyes or skin, swelling of the abdomen or legs, vomiting blood, black stools, or new confusion or drowsiness. These can be signs of advanced liver disease.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "I'm not overweight. Can I still have fatty liver?",
        a: "Yes. It is common in people of normal weight too, particularly in South Asians, who tend to store fat around the waist and in the liver. It is assessed the same way.",
      },
      {
        q: "Are there medicines for fatty liver?",
        a: "Lifestyle change is the main treatment. A few medicines are now used for people with inflammation and scarring, and some diabetes and weight-loss medicines help the liver too. Whether any of them suits you depends on your stage. Avoid unproven liver detox products.",
      },
      {
        q: "Do I have to avoid all fat in my food?",
        a: "No. Sugar, refined carbohydrates and total calories matter more than fat itself. Small amounts of healthy fats, such as nuts, seeds and fish, are fine.",
      },
    ],
    videos: ["uTWES2pnSso", "GAvNw0T6sfs"],
    relatedConditions: ["fatty-liver", "cirrhosis-hepatitis"],
    relatedProcedures: [],
    sources: [nhsFattyLiver, niddkFattyLiver],
  },
  {
    slug: "preparing-for-endoscopy",
    category: "Endoscopy",
    title: "Preparing for an endoscopy or colonoscopy",
    excerpt: "Fasting, bowel preparation, medicines and what to expect on the day.",
    image: { src: "/images/guides/endoscopy-room.webp", alt: "Endoscopy room with the video endoscope stack and an examination couch" },
    takeaways: [
      "Tell the team early about blood thinners, diabetes medicines and iron tablets.",
      "For a colonoscopy, a clean bowel is the biggest factor in a good examination.",
      "After sedation, someone must take you home, and you should not drive for 24 hours.",
    ],
    intro:
      "Good preparation makes the procedure quicker, more accurate and less likely to need repeating. Here is what to do in the days before, what happens on the day, and how to look after yourself afterwards.",
    sections: [
      {
        heading: "In the week before",
        points: [
          {
            lead: "Blood thinners",
            text: "(aspirin, clopidogrel, warfarin, apixaban, rivaroxaban and others): tell the team early. Some may be paused, but only on the advice of the doctor who prescribed them.",
          },
          { lead: "Diabetes medicines", text: "insulin and some tablets need adjusting while you are fasting. You will be told how." },
          { lead: "Iron tablets", text: "usually stopped 7 days before a colonoscopy, as they make the bowel harder to see." },
          { lead: "Health conditions", text: "mention heart, lung or kidney disease, allergies, and if you are or may be pregnant." },
          { lead: "A companion", text: "if you are having sedation, arrange for someone to take you home." },
        ],
      },
      {
        heading: "Bowel preparation for colonoscopy",
        steps: [
          { title: "Low-fibre food", text: "For a few days before, eat white rice, idli, white bread, eggs and curd. Avoid fruit and vegetable skins, seeds, nuts and whole grains." },
          { title: "Clear fluids", text: "The day before, switch to clear fluids: water, clear soup, tea without milk, and juice without pulp." },
          { title: "The laxative", text: "Take the bowel preparation exactly as instructed, often split between the evening before and the morning of the test." },
          { title: "Stay near a toilet", text: "Diarrhoea usually starts within a few hours of the first dose. Keep drinking clear fluids." },
          { title: "Check it has worked", text: "Your stools should become watery, pale yellow and see-through." },
        ],
        callouts: [
          {
            tone: "tip",
            title: "Make the preparation easier",
            body: "Chill the solution and drink it through a straw. A barrier cream such as petroleum jelly helps if your bottom gets sore.",
          },
        ],
      },
      {
        heading: "On the day",
        steps: [
          { title: "Fasting", text: "For a gastroscopy, nothing to eat for at least 6 hours before. Sips of water may be allowed until about 2 hours before." },
          { title: "Check-in and consent", text: "The procedure is explained, your questions are answered and you sign a consent form." },
          { title: "Sedation or throat spray", text: "A small cannula is placed in your hand for sedation, or your throat is numbed with a spray." },
          { title: "The procedure", text: "A gastroscopy takes 15 to 45 minutes and a colonoscopy 30 to 45 minutes. Plan to spend a few hours at the hospital." },
          { title: "Recovery", text: "You rest while the sedation wears off, usually for 30 minutes to an hour." },
          { title: "Going home", text: "You are told what was seen before you leave, with written instructions." },
        ],
      },
      {
        heading: "After the procedure",
        points: [
          { text: "Mild bloating or cramps after a colonoscopy are common and usually settle within a few hours as you pass wind." },
          { text: "A sore throat after a gastroscopy is normal for a day or two." },
          { text: "You can usually eat normally once the throat spray or sedation has worn off, unless you are told otherwise." },
          { text: "For 24 hours after sedation, do not drive, drink alcohol, operate machinery or sign important documents." },
          { text: "Biopsy results take a few days and are discussed at your follow-up visit." },
        ],
        callouts: [
          {
            tone: "warning",
            title: "Seek help urgently if you notice",
            body: "severe or worsening abdominal pain, fever, vomiting blood, heavy bleeding from the back passage, black stools, or chest pain. Go to the nearest emergency department or call 112.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Will it hurt?",
        a: "Most people feel some pressure or bloating rather than pain. Sedation makes you relaxed and drowsy, and many people remember little of the procedure.",
      },
      {
        q: "Can I take my usual medicines that morning?",
        a: "Most medicines can be taken with a sip of water. The exceptions are the ones the team has given you specific advice about, usually blood thinners and diabetes medicines.",
      },
      {
        q: "What if my stools are not clear by the morning?",
        a: "Tell the team when you arrive. If the bowel is not clean enough, small polyps can be missed and the colonoscopy may need to be repeated.",
      },
    ],
    videos: [],
    relatedConditions: ["acid-reflux-gastritis", "inflammatory-bowel-disease"],
    relatedProcedures: ["upper-gi-endoscopy", "colonoscopy"],
    sources: [nhsGastroscopy, nhsColonoscopy],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

/** Reading time from the guide's own text, at 200 words a minute. */
export function guideReadMinutes(g: Guide) {
  const text = [
    g.intro,
    ...g.takeaways,
    ...g.sections.flatMap((s) => [
      ...(s.paragraphs ?? []),
      ...(s.points ?? []).map((p) => `${p.lead ?? ""} ${p.text}`),
      ...(s.steps ?? []).map((st) => `${st.title} ${st.text}`),
      ...(s.table?.rows ?? []).flatMap((r) => r.cells),
      ...(s.callouts ?? []).map((c) => `${c.title} ${c.body}`),
    ]),
    ...g.faqs.flatMap((f) => [f.q, f.a]),
  ].join(" ");
  return Math.max(2, Math.round(text.split(/\s+/).length / 200));
}
