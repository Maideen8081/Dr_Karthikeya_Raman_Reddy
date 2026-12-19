import type { Procedure } from "@/types";

// Procedures listed in the doctor's onboarding form and CARE Hospitals profile.
// Preparation advice is general; the hospital gives final written instructions for each booking.
const standardRisks =
  "Endoscopic procedures are generally safe. Possible risks include reaction to sedation, bleeding, infection and, rarely, a tear (perforation). Your risks depend on the procedure and your health, and are explained before you consent.";

export const procedures: Procedure[] = [
  {
    slug: "upper-gi-endoscopy",
    name: "Upper GI endoscopy (OGD)",
    shortName: "Upper GI endoscopy",
    usedFor: "Acidity, ulcers, swallowing problems, bleeding, biopsies",
    summary:
      "A thin flexible camera passed through the mouth to examine the food pipe, stomach and duodenum, and to take biopsies or treat problems.",
    image: { src: "/images/procedures/upper-gi.webp", alt: "Illustration of upper GI endoscopy treating a stomach ulcer: heat, injection, clips and spray" },
    overview: [
      "Upper GI endoscopy, also called OGD or gastroscopy, lets the doctor see the inner lining of the oesophagus, stomach and first part of the small intestine on a screen.",
      "It is the most common endoscopic test. Small biopsies can be taken painlessly, and many problems such as bleeding ulcers, varices or narrowings can be treated during the same procedure.",
    ],
    whenConsidered: [
      "Persistent acidity or upper-abdominal pain",
      "Difficulty swallowing",
      "Vomiting blood or black stools",
      "Anaemia or unexplained weight loss",
      "Screening for varices in liver disease",
    ],
    preparation: [
      "No food for about 6 hours and no liquids for 2 hours before",
      "Bring a list of all your medicines, especially blood thinners and diabetes medicines",
      "Come with someone if you are having sedation",
    ],
    duringProcedure: [
      "A numbing spray is used on the throat; sedation is given if planned",
      "The scope is passed gently through the mouth",
      "Most examinations take 5 to 15 minutes",
    ],
    recovery: [
      "You rest for a short while until sedation wears off",
      "A mild sore throat or bloating is common and settles quickly",
      "Do not drive for the rest of the day after sedation",
    ],
    risks: standardRisks,
    alternatives:
      "Depending on the question, a barium swallow, CT scan or breath and stool tests for H. pylori may be used. They cannot take biopsies or treat bleeding, so endoscopy is preferred when there are warning signs.",
    relatedConditions: ["acid-reflux-gastritis", "cirrhosis-hepatitis", "swallowing-difficulty-achalasia"],
    faqs: [
      {
        q: "Is endoscopy painful?",
        a: "Most people feel mild discomfort rather than pain. Sedation makes the procedure comfortable for those who prefer it.",
      },
    ],
  },
  {
    slug: "colonoscopy",
    name: "Colonoscopy & polypectomy",
    shortName: "Colonoscopy",
    usedFor: "Bleeding, bowel changes, IBD, polyp removal, screening",
    summary:
      "Examination of the large intestine with a flexible camera, with removal of polyps (polypectomy) and biopsies in the same sitting.",
    image: { src: "/images/procedures/colonoscopy.webp", alt: "Diagram of a colonoscopy: the colonoscope passed into the large bowel, with the image on a screen" },
    overview: [
      "Colonoscopy examines the full length of the large intestine and the end of the small intestine. It is the best test for finding the cause of rectal bleeding or changed bowel habits, and for diagnosing inflammatory bowel disease.",
      "Polyps are small growths that can turn into cancer over years. Removing them during colonoscopy (polypectomy) is one of the most effective ways to prevent bowel cancer.",
    ],
    whenConsidered: [
      "Blood in the stools or anaemia",
      "Change in bowel habit lasting several weeks",
      "Suspected or known ulcerative colitis or Crohn's disease",
      "Bowel cancer screening and polyp follow-up",
    ],
    preparation: [
      "A low-fibre diet for a day or two before",
      "A bowel-cleansing solution taken as instructed; a clean bowel is essential",
      "Adjustment of iron tablets, blood thinners and diabetes medicines as advised",
    ],
    duringProcedure: [
      "Done under sedation in most cases",
      "Takes about 20 to 45 minutes",
      "Polyps are removed with a small snare and sent for testing",
    ],
    recovery: [
      "Some bloating or wind for a few hours",
      "Normal diet usually the same day",
      "Biopsy and polyp results are discussed at follow-up",
    ],
    risks: standardRisks,
    alternatives:
      "Stool tests and CT colonography can screen the bowel, but an abnormal result usually still needs a colonoscopy, and polyps can only be removed during colonoscopy.",
    relatedConditions: ["inflammatory-bowel-disease", "ibs-constipation-bowel-habits"],
    faqs: [
      {
        q: "Why is bowel preparation so important?",
        a: "A clean bowel lets the doctor see the lining clearly. Poor preparation can hide polyps and may mean repeating the procedure.",
      },
    ],
  },
  {
    slug: "ercp",
    name: "ERCP (endoscopic retrograde cholangiopancreatography)",
    shortName: "ERCP",
    usedFor: "Bile duct stones, jaundice, strictures, biliary stenting",
    summary:
      "A specialised endoscopy combined with X-ray to clear bile duct stones, relieve jaundice and place stents, without surgery.",
    image: { src: "/images/procedures/ercp-stones-diagram.webp", alt: "Illustration of ERCP: an endoscope in the duodenum with a balloon sweeping gallstones out of the bile duct" },
    overview: [
      "ERCP uses a side-viewing endoscope passed to the opening of the bile and pancreatic ducts in the duodenum. A fine tube is placed in the duct, contrast dye is injected and X-ray images guide the treatment.",
      "Through the scope, stones can be removed, narrowings can be opened with plastic or metal stents, and samples can be taken.",
    ],
    whenConsidered: [
      "Stones in the bile duct",
      "Obstructive jaundice",
      "Cholangitis (bile duct infection)",
      "Benign or malignant bile duct strictures",
      "Some pancreatic duct problems and bile leaks",
    ],
    preparation: [
      "No food for at least 6 hours before",
      "Blood tests including clotting, as advised",
      "Blood thinners stopped only on your doctor's advice",
      "Usually done as a day-care or short-stay procedure",
    ],
    duringProcedure: [
      "Done under deep sedation or anaesthesia",
      "Typically takes 30 to 60 minutes",
      "X-ray screening is used throughout",
    ],
    recovery: [
      "Observation for some hours, sometimes overnight",
      "Diet restarted gradually once you are comfortable",
      "Stents may need to be changed or removed later",
    ],
    risks:
      "ERCP is a well-established procedure. Specific risks include pancreatitis after ERCP, bleeding, infection and, rarely, perforation. These are discussed in detail before the procedure.",
    alternatives:
      "MRCP and EUS show the bile ducts but do not treat them. If ERCP is not possible, drainage through the skin by a radiologist (PTBD), EUS-guided drainage or surgery may be considered.",
    relatedConditions: ["bile-duct-stones-jaundice", "pancreatitis-pancreatic-cysts", "pancreatic-biliary-tumours"],
    faqs: [
      {
        q: "Will I need to stay in hospital after ERCP?",
        a: "Many patients go home the same day or the next morning. The hospital stay depends on your condition and what was done during ERCP.",
      },
    ],
  },
  {
    slug: "endoscopic-ultrasound",
    name: "Endoscopic ultrasound (EUS)",
    shortName: "Endoscopic ultrasound",
    usedFor: "Pancreas, bile duct, cysts, staging, guided drainage",
    summary:
      "An endoscope with an ultrasound probe at its tip, giving detailed images of the pancreas, bile ducts and gut wall, with guided sampling and drainage.",
    image: { src: "/images/procedures/eus-biopsy.webp", alt: "Illustration of endoscopic ultrasound with a fine needle taking a sample from the pancreas" },
    overview: [
      "Because the ultrasound probe sits right next to the organ being examined, EUS produces much sharper pictures of the pancreas and bile ducts than a scan through the skin.",
      "Diagnostic EUS finds small stones, assesses cysts and lumps, and stages some cancers. Therapeutic EUS can take needle samples, and drain fluid collections or blocked ducts.",
    ],
    whenConsidered: [
      "Pancreatic cysts or masses",
      "Unexplained bile duct dilatation or suspected small stones",
      "Lumps beneath the gut lining",
      "Staging of oesophageal, stomach and pancreatic tumours",
      "Drainage of pancreatic fluid collections",
    ],
    preparation: [
      "No food for about 6 hours before",
      "Blood thinners adjusted as advised if sampling is planned",
      "Come with someone, as sedation is used",
    ],
    duringProcedure: [
      "Done under sedation",
      "Takes about 20 to 45 minutes, longer for therapeutic procedures",
    ],
    recovery: [
      "Short observation until the sedation wears off",
      "Sample results usually take a few days",
    ],
    risks: standardRisks,
    alternatives:
      "CT, MRI and MRCP give an overview of the pancreas and bile ducts. EUS is added when closer detail or a tissue sample is needed.",
    relatedConditions: ["pancreatitis-pancreatic-cysts", "bile-duct-stones-jaundice", "pancreatic-biliary-tumours"],
    faqs: [
      {
        q: "How is EUS different from a normal ultrasound?",
        a: "A normal ultrasound is done from outside the abdomen. EUS is done from inside the stomach or duodenum, right next to the pancreas, so the images are far more detailed.",
      },
    ],
  },
  {
    slug: "poem",
    name: "POEM (peroral endoscopic myotomy)",
    shortName: "POEM",
    usedFor: "Achalasia and spastic oesophageal disorders",
    summary:
      "An incision-free endoscopic procedure that releases the tight muscle at the lower end of the food pipe in achalasia.",
    image: { src: "/images/procedures/poem.webp", alt: "Illustration of the lower oesophagus and its muscle layer" },
    overview: [
      "In achalasia, the lower oesophageal muscle stays tight and food cannot pass easily into the stomach. POEM divides this muscle from the inside, through a tunnel made within the wall of the oesophagus.",
      "There are no cuts on the skin. Suitability is decided only after manometry confirms the diagnosis and other causes have been ruled out.",
    ],
    whenConsidered: [
      "Achalasia confirmed on manometry",
      "Some spastic oesophageal motility disorders",
      "Recurrent symptoms after earlier dilatation or surgery",
    ],
    preparation: [
      "Liquid diet for a day or two before, as advised",
      "Pre-anaesthetic assessment",
      "Planned hospital admission",
    ],
    duringProcedure: [
      "Performed under general anaesthesia",
      "Usually takes 1 to 2 hours",
    ],
    recovery: [
      "Hospital stay of about 1 to 3 days",
      "Liquids first, then soft food over the following days",
      "Follow-up to check swallowing and reflux",
    ],
    risks:
      "POEM has a good safety record in experienced hands. Risks include bleeding, air leakage around the oesophagus, infection and later acid reflux, which is usually treatable with medicine.",
    alternatives:
      "Balloon dilatation and laparoscopic Heller myotomy are the main alternatives. Botulinum toxin injection gives short-term relief for people who are not fit for other options. The choice depends on the type of achalasia and your health.",
    relatedConditions: ["swallowing-difficulty-achalasia"],
    faqs: [
      {
        q: "Will I have reflux after POEM?",
        a: "Some patients develop reflux afterwards. It is usually controlled with acid-reducing medicines and is monitored at follow-up.",
      },
    ],
  },
  {
    slug: "evl-band-ligation",
    name: "Endoscopic variceal band ligation (EVL)",
    shortName: "Variceal band ligation",
    usedFor: "Varices in cirrhosis and portal hypertension",
    summary:
      "Small rubber bands placed on enlarged veins in the food pipe to stop or prevent bleeding in people with liver disease.",
    image: { src: "/images/procedures/evl.webp", alt: "Illustration of rubber bands placed on oesophageal varices through an endoscope" },
    overview: [
      "In cirrhosis, raised pressure in the portal vein causes veins in the oesophagus to swell (varices). These can bleed suddenly and heavily.",
      "During endoscopy, small elastic bands are placed around the varices so they shrink and close. Several sessions a few weeks apart are often needed.",
    ],
    whenConsidered: [
      "Large varices found on screening endoscopy",
      "Active or previous variceal bleeding",
    ],
    preparation: [
      "No food for about 6 hours before",
      "Blood tests including platelet count and clotting",
    ],
    duringProcedure: ["Done during an upper GI endoscopy, usually under sedation", "Takes about 15 to 30 minutes"],
    recovery: [
      "Mild chest discomfort or difficulty swallowing for a day or two",
      "Soft, cool foods at first",
      "Repeat sessions until the varices are closed",
    ],
    risks: standardRisks,
    alternatives:
      "Beta-blocker medicines can prevent a first bleed in some patients. When bleeding is not controlled endoscopically, a radiological shunt (TIPS) may be considered.",
    relatedConditions: ["cirrhosis-hepatitis"],
    faqs: [],
  },
  {
    slug: "endoscopic-mucosal-resection",
    name: "Endoscopic mucosal resection (EMR)",
    shortName: "EMR",
    usedFor: "Larger polyps and early flat lesions",
    summary:
      "Removal of larger polyps and early lesions from the lining of the gut through an endoscope, avoiding surgery in suitable cases.",
    image: { src: "/images/procedures/emr.webp", alt: "Four endoscopy views of EMR: a flat colon polyp, lifted with blue dye and removed" },
    overview: [
      "EMR lifts a lesion away from the deeper layers with an injection of fluid and then removes it with a snare. It is used for polyps and early lesions that are too large for simple polypectomy.",
    ],
    whenConsidered: ["Large or flat polyps in the colon or stomach", "Selected early lesions of the gut lining"],
    preparation: ["Same as for upper GI endoscopy or colonoscopy, depending on the site", "Review of blood thinners"],
    duringProcedure: ["Done under sedation", "Time depends on size and site of the lesion"],
    recovery: ["Short observation, sometimes overnight", "Pathology results discussed at follow-up"],
    risks: standardRisks,
    alternatives:
      "Endoscopic submucosal dissection (ESD) may suit some lesions. Surgery is advised when a lesion is too deep or too large to remove through the endoscope.",
    // Small polyps are removed at colonoscopy (polypectomy); EMR is for lesions too large for that.
    relatedConditions: [],
    faqs: [],
  },
  {
    slug: "stenting-dilatation",
    name: "Stenting, dilatation & foreign-body removal",
    shortName: "Stenting & dilatation",
    usedFor: "Narrowings of the gut or bile duct, stuck food or objects",
    summary:
      "Opening narrowed segments with balloons or self-expanding metal stents, and removing swallowed objects or stuck food through an endoscope.",
    image: { src: "/images/procedures/dilation.webp", alt: "Illustration of a balloon passed through an endoscope to widen a narrowed oesophagus" },
    overview: [
      "Narrowings in the oesophagus, stomach outlet, intestine or bile duct can block the passage of food or bile. They can often be widened with a balloon or held open with a luminal or biliary metal stent.",
      "Food that is stuck or objects that have been swallowed can usually be removed endoscopically, avoiding surgery.",
    ],
    whenConsidered: [
      "Strictures after reflux, surgery or radiation",
      "Blockages from tumours, to relieve symptoms",
      "Food bolus or swallowed objects such as coins or bones",
    ],
    preparation: ["Nil by mouth for about 6 hours, except in emergencies", "Imaging beforehand when needed"],
    duringProcedure: ["Done under sedation or anaesthesia", "X-ray guidance is used for some stents"],
    recovery: ["Diet advice specific to the stent or dilatation", "Repeat dilatation may be needed for some strictures"],
    risks: standardRisks,
    alternatives:
      "Depending on the cause and site of the narrowing, surgery, a feeding tube or drainage by a radiologist may be considered instead.",
    relatedConditions: ["swallowing-difficulty-achalasia", "bile-duct-stones-jaundice", "pancreatic-biliary-tumours"],
    faqs: [],
  },
  {
    slug: "oesophageal-anorectal-manometry",
    name: "Oesophageal & anorectal manometry",
    shortName: "Manometry",
    usedFor: "Swallowing problems, achalasia, chronic constipation",
    summary:
      "Pressure measurements of the food pipe or the anal sphincter muscles, to diagnose motility disorders such as achalasia and pelvic floor problems.",
    image: { src: "/images/procedures/manometry.webp", alt: "High-resolution oesophageal manometry pressure map, from the upper to the lower sphincter" },
    overview: [
      "Manometry uses a thin, flexible catheter with pressure sensors. In oesophageal manometry it is passed through the nose while you take small sips of water; in anorectal manometry it measures how the muscles of the back passage squeeze and relax.",
      "It does not need sedation and is the key test for achalasia and for constipation that has not improved with standard treatment.",
    ],
    whenConsidered: [
      "Difficulty swallowing with a normal endoscopy",
      "Suspected achalasia, before POEM or dilatation",
      "Chronic constipation or faecal incontinence",
    ],
    preparation: [
      "Fasting for about 6 hours for oesophageal manometry",
      "Some medicines paused beforehand, as advised",
      "An enema may be advised before anorectal manometry",
    ],
    duringProcedure: ["You stay awake so you can swallow or squeeze when asked", "Takes about 20 to 40 minutes"],
    recovery: ["You can return to normal activities immediately"],
    risks: "Manometry is very low risk. You may feel brief discomfort in the nose or throat, or mild soreness.",
    alternatives:
      "A barium swallow or defaecography can add information, but neither measures muscle pressure directly.",
    relatedConditions: ["swallowing-difficulty-achalasia", "ibs-constipation-bowel-habits"],
    faqs: [],
  },
  {
    slug: "double-balloon-enteroscopy",
    name: "Double-balloon enteroscopy",
    shortName: "Enteroscopy",
    usedFor: "Small-bowel bleeding, Crohn's disease, small-bowel lesions",
    summary:
      "A long endoscope with balloons that reaches deep into the small intestine, beyond the range of standard endoscopy and colonoscopy.",
    image: { src: "/images/procedures/enteroscopy.webp", alt: "Illustration of balloon enteroscopy through the mouth and from below to reach the small intestine" },
    overview: [
      "The small intestine is several metres long and hard to reach. Double-balloon enteroscopy uses balloons to pleat the bowel over the scope, allowing deep examination, biopsy and treatment.",
    ],
    whenConsidered: [
      "Bleeding or anaemia with normal endoscopy and colonoscopy",
      "Abnormal findings on capsule endoscopy or CT",
      "Small-bowel Crohn's disease, polyps or strictures",
    ],
    preparation: ["Fasting, and bowel preparation if done through the lower route", "Pre-anaesthetic review"],
    duringProcedure: ["Done under deep sedation or anaesthesia", "Can take 1 to 2 hours"],
    recovery: ["Observation for a few hours", "Bloating is common and settles"],
    risks: standardRisks,
    alternatives:
      "Capsule endoscopy views the small bowel but cannot take biopsies or treat lesions. CT or MR enterography images the bowel from outside.",
    relatedConditions: ["inflammatory-bowel-disease"],
    faqs: [],
  },
];

export const getProcedure = (slug: string) => procedures.find((p) => p.slug === slug);
