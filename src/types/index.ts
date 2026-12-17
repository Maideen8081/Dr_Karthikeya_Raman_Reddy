// Shared content types. Every page reads its copy from src/data, typed here.

export type ImageAsset = {
  src: string;
  alt: string;
};

export type Faq = {
  q: string;
  a: string;
};

export type Location = {
  id: string;
  name: string;
  shortName: string;
  area: string;
  address: string;
  landmark?: string;
  role: string;
  phone: string;
  phoneLabel: string;
  /** Doctor's consultation hours at this hospital, by day. */
  hours: { day: string; time: string }[];
  hoursNote: string;
  mapsUrl: string;
  mapEmbedQuery: string;
  /** Real photo of the hospital, if one is available. */
  image?: ImageAsset;
  /** Short tag shown beside the name, such as "Main location". */
  badge?: string;
};

export type Condition = {
  slug: string;
  name: string;
  /** Short name for menus and chips. */
  shortName: string;
  group: "Digestive" | "Liver" | "Pancreas & bile duct" | "Swallowing & motility" | "Bowel";
  summary: string;
  image: ImageAsset;
  overview: string[];
  symptoms: string[];
  causes: string[];
  evaluation: string[];
  treatment: string[];
  whenToSeeDoctor: string;
  relatedProcedures: string[];
  faqs: Faq[];
};

export type Procedure = {
  slug: string;
  name: string;
  shortName: string;
  usedFor: string;
  summary: string;
  image: ImageAsset;
  overview: string[];
  whenConsidered: string[];
  preparation: string[];
  duringProcedure: string[];
  recovery: string[];
  risks: string;
  relatedConditions: string[];
  faqs: Faq[];
};

export type DoctorVideo = {
  youtubeId: string;
  title: string;
  summary: string;
  takeaway: string;
  thumbnail: string;
  source: string;
};

export type Guide = {
  slug: string;
  title: string;
  excerpt: string;
  readMinutes: number;
  image: ImageAsset;
  sections: { heading: string; body: string[] }[];
  relatedConditions: string[];
  /** Official patient information the guide was checked against. */
  sources: { label: string; url: string }[];
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};
