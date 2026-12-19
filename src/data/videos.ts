import type { DoctorVideo, InstagramPost, MediaVideo, VideoChannel } from "@/types";

/*
 * Everything on the Media page. Videos, posts and profiles are only listed here once they are confirmed
 * as the doctor's own (or published by his hospital). Empty lists hide their section.
 */

/** The doctor's own introduction video (vertical, 1 min 27 s). Poster: a real frame from the video, 2 s in. */
export const introVideo = {
  src: "/videos/dr-karthik-introduction.mp4",
  poster: "/images/videos/introduction-portrait.webp",
  thumbnail: "/images/videos/introduction.webp",
  title: "Meet Dr Karthikeya",
  duration: "1 min 27 s",
};

/** YouTube channels that publish his videos (each checked with YouTube oEmbed, Dec 2026). */
export const channels = {
  own: { name: "Dr B Karthikeya Raman Reddy", url: "https://www.youtube.com/@drkarthikeyaramanreddy" },
  sunrise: { name: "Sunrise Hospitals, Shamshabad", url: "https://www.youtube.com/@SunriseHospitalsShamshabad" },
  care: { name: "CARE Hospitals", url: "https://www.youtube.com/@CAREHospitalsIndia" },
  volga: { name: "Volga Health", url: "https://www.youtube.com/@VolgaHealth" },
} satisfies Record<string, VideoChannel>;

/** The doctor's own YouTube channel, linked from the Media page. */
export const youtubeChannel = channels.own;

/**
 * Every YouTube video of the doctor found in Dec 2026, newest first within each channel.
 * Thumbnails are the videos' own YouTube thumbnails; Shorts also get their vertical frame (portraitPoster).
 */
const short = (id: string) => ({ thumbnail: `/images/videos/${id}.webp`, portraitPoster: `/images/videos/${id}-portrait.webp` });

export const doctorVideos: DoctorVideo[] = [
  {
    youtubeId: "frIvsdLq9hg",
    title: "Blood in stool? Rectal bleeding is not always piles",
    summary:
      "Why rectal bleeding should never be assumed to be piles, and when a sigmoidoscopy or colonoscopy is needed to find the cause.",
    tag: "Bowel",
    ...short("frIvsdLq9hg"),
    channel: channels.own,
  },
  {
    youtubeId: "a2p6133EBWQ",
    title: "Acidity or GERD? Chest burn after meals explained",
    summary: "The difference between occasional acidity and GERD, why reflux happens and when an endoscopy helps.",
    tag: "Acidity",
    ...short("a2p6133EBWQ"),
    channel: channels.own,
  },
  {
    youtubeId: "uTWES2pnSso",
    title: "Grade 1 or grade 2 fatty liver: is it a warning sign?",
    summary: "What an ultrasound grade of fatty liver means, and the diet and lifestyle changes that help it improve.",
    tag: "Fatty liver",
    ...short("uTWES2pnSso"),
    channel: channels.own,
  },
  {
    youtubeId: "7IoDfob2YHk",
    title: "Advanced endoscopy without open surgery: EUS, ERCP, POEM",
    summary: "How endoscopic ultrasound, ERCP, variceal banding and POEM diagnose and treat digestive problems without open surgery.",
    tag: "Endoscopy",
    ...short("7IoDfob2YHk"),
    channel: channels.own,
  },
  {
    youtubeId: "2BN9K4vu0J4",
    title: "Weight loss injections: are they safe?",
    summary: "Obesity treatment options and what to know about injections such as semaglutide before starting one.",
    tag: "Weight",
    ...short("2BN9K4vu0J4"),
    channel: channels.own,
  },
  {
    youtubeId: "y9iW4Tp5P44",
    title: "Why does acidity keep coming back?",
    summary: "Late meals, tea and coffee, stress, overeating and weight gain: the common reasons acidity returns after tablets.",
    tag: "Acidity",
    ...short("y9iW4Tp5P44"),
    channel: channels.sunrise,
  },
  {
    youtubeId: "vKRBlnXpAUI",
    title: "Why you're always bloated",
    summary: "When frequent bloating, reflux or irregular bowel habits point to a digestive problem that needs checking.",
    tag: "Bloating",
    ...short("vKRBlnXpAUI"),
    channel: channels.sunrise,
  },
  {
    youtubeId: "Nhq6vM02aAE",
    title: "World Digestive Health Day: gut health facts",
    summary: "How food habits, stress, poor sleep and long sitting hours raise the risk of gastritis, fatty liver and IBS before 40.",
    tag: "Gut health",
    ...short("Nhq6vM02aAE"),
    channel: channels.sunrise,
  },
  {
    youtubeId: "FYrlzyCn42o",
    title: "World Liver Day 2026: early signs of liver disease",
    summary: "Why early liver disease often has no symptoms, and the screening and daily habits that protect the liver.",
    tag: "Liver",
    ...short("FYrlzyCn42o"),
    channel: channels.sunrise,
  },
  {
    youtubeId: "WWhmMnUnHso",
    title: "Can digestive problems affect your mind?",
    summary: "How bloating, acidity and poor digestion can show up as irritability, anxiety and tiredness.",
    tag: "Gut health",
    ...short("WWhmMnUnHso"),
    channel: channels.sunrise,
  },
  {
    youtubeId: "Qxhk851QKgo",
    title: "Is fatty liver a significant problem?",
    summary:
      "Why fatty liver found on a routine ultrasound deserves a proper medical evaluation rather than being dismissed.",
    tag: "Fatty liver",
    ...short("Qxhk851QKgo"),
    channel: channels.care,
  },
  {
    youtubeId: "GAvNw0T6sfs",
    title: "How do you treat fatty liver?",
    summary:
      "Nutrition, steady weight loss, control of metabolic risk factors and structured follow-up in fatty liver care.",
    tag: "Fatty liver",
    ...short("GAvNw0T6sfs"),
    channel: channels.care,
  },
  {
    youtubeId: "hD9l8YC-pE0",
    title: "What are the types of fatty liver?",
    summary:
      "The difference between metabolic fatty liver (MASLD) and alcohol-related fatty liver, and why it changes the plan.",
    tag: "Fatty liver",
    ...short("hD9l8YC-pE0"),
    channel: channels.care,
  },
  {
    youtubeId: "QxVBkc52jzk",
    title: "Black stools: what they can mean (Telugu)",
    summary: "A Telugu interview on black stools, severe stomach pain and bleeding from the gut, and when to see a doctor.",
    tag: "Bleeding",
    thumbnail: "/images/videos/QxVBkc52jzk.webp",
    channel: channels.volga,
  },
  {
    youtubeId: "iy-vbt4u7L0",
    title: "GERD, bloating and gas pain (Telugu)",
    summary: "A Telugu interview on GERD: why food comes back up into the throat, and what causes bloating and gas pain.",
    tag: "Acidity",
    thumbnail: "/images/videos/iy-vbt4u7L0.webp",
    channel: channels.volga,
  },
];

/** Every video on the Media page, in display order. The first one is featured when the page loads. */
export const mediaVideos: MediaVideo[] = [
  ...doctorVideos.map(
    (v): MediaVideo => ({
      id: v.youtubeId,
      kind: "youtube",
      youtubeId: v.youtubeId,
      title: v.title,
      summary: v.summary,
      tag: v.tag,
      thumbnail: v.thumbnail,
      portraitPoster: v.portraitPoster,
      source: v.channel.name,
    }),
  ),
  {
    id: "introduction",
    kind: "file",
    src: introVideo.src,
    title: introVideo.title,
    summary: `A ${introVideo.duration} introduction from Dr Karthikeya.`,
    tag: "Introduction",
    thumbnail: introVideo.thumbnail,
    portraitPoster: introVideo.poster,
    source: "Dr B Karthikeya Raman Reddy",
  },
];

/** The doctor's own Instagram profile. Null until confirmed (see docs/LAUNCH-CHECKLIST.md); the card is hidden while null. */
export const instagramProfile: string | null = null;

/**
 * Instagram posts or reels to embed, as their public URLs, e.g. https://www.instagram.com/reel/ABC123/.
 * Not added yet: no Instagram account of the doctor was found (searched Dec 2026).
 */
export const instagramPosts: InstagramPost[] = [];
