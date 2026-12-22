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
  /** Page title for search results, when "<shortName> treatment in Hyderabad" would not be accurate. */
  metaTitle?: string;
  image: ImageAsset;
  overview: string[];
  symptoms: string[];
  causes: string[];
  evaluation: string[];
  treatment: string[];
  whenToSeeDoctor: string;
  relatedProcedures: string[];
  /** YouTube IDs of the doctor's own videos on this topic (from src/data/videos.ts). */
  videos?: string[];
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
  /** Other tests or treatments that may be considered instead. */
  alternatives: string;
  relatedConditions: string[];
  faqs: Faq[];
};

/** A YouTube channel that publishes the doctor's videos. */
export type VideoChannel = { name: string; url: string };

export type DoctorVideo = {
  youtubeId: string;
  title: string;
  summary: string;
  /** Short topic label, e.g. "Fatty liver". */
  tag: string;
  /** The video's own YouTube thumbnail (16:9), saved in /public/images/videos. */
  thumbnail: string;
  /** YouTube Shorts are vertical: their vertical frame, shown uncropped in the 16:9 player. */
  portraitPoster?: string;
  channel: VideoChannel;
};

/** A video on the Media page: a YouTube video or a file served from /public. */
export type MediaVideo = {
  id: string;
  title: string;
  summary: string;
  /** Short label, e.g. "Fatty liver". */
  tag: string;
  /** 16:9 thumbnail, used in the video list. */
  thumbnail: string;
  /** Vertical video: its vertical frame, shown uncropped in the 16:9 player. */
  portraitPoster?: string;
  /** Who published it, e.g. the doctor's own channel. */
  source: string;
} & ({ kind: "youtube"; youtubeId: string } | { kind: "file"; src: string });

export type InstagramPost = {
  /** Public post or reel URL. */
  url: string;
  /** Short description, used as the embed's accessible title. */
  title: string;
};

/** A bullet in a guide. `lead` is shown in bold before the text, e.g. "Blood thinners". */
export type GuidePoint = { lead?: string; text: string };

/** Highlighted box in a guide: a practical tip, or signs that need urgent care. */
export type GuideCallout = { tone: "tip" | "warning"; title: string; body: string; link?: { label: string; href: string } };

/** One section of a guide. Any mix of paragraphs, bullets, numbered steps, a comparison table and callouts. */
export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  points?: GuidePoint[];
  steps?: { title: string; text: string }[];
  table?: { columns: string[]; rows: { label: string; cells: string[] }[] };
  callouts?: GuideCallout[];
};

export type Guide = {
  slug: string;
  /** Short subject label shown on the guide card, e.g. "Endoscopy". */
  category: string;
  title: string;
  /** One-line summary under the title and on guide cards. */
  excerpt: string;
  image: ImageAsset;
  /** Three short points shown in the "Key takeaways" box. */
  takeaways: string[];
  /** Opening paragraph, shown before the first section. */
  intro: string;
  sections: GuideSection[];
  faqs: Faq[];
  /** YouTube ids from src/data/videos.ts. */
  videos: string[];
  relatedConditions: string[];
  relatedProcedures: string[];
  /** Official patient information the guide was checked against. */
  sources: { label: string; url: string }[];
};

/** A plain link, or a dropdown of links (a dropdown has no page of its own). */
export type NavItem = { label: string; href: string; children?: undefined } | NavDropdown;

export type NavLink = { label: string; href: string; description: string; image: string };

/** id: used for the panel's element id. basePath: marks the menu as current on its pages. */
export type NavDropdown = {
  id: string;
  label: string;
  href?: undefined;
  basePath: string;
  intro: string;
  prompt: string;
  children: NavLink[];
};
