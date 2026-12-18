import type { DoctorVideo, InstagramPost, MediaVideo } from "@/types";

/*
 * Everything on the Media page. Videos, posts and profiles are only listed here once they are confirmed
 * as the doctor's own (or published by his hospital). Empty lists hide their section.
 */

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

/** Every video on the Media page, in display order. The first one is featured when the page loads. */
export const mediaVideos: MediaVideo[] = [
  ...doctorVideos.map(
    (v): MediaVideo => ({
      id: v.youtubeId,
      kind: "youtube",
      youtubeId: v.youtubeId,
      title: v.title,
      summary: v.summary,
      tag: "Fatty liver",
      thumbnail: v.thumbnail,
    }),
  ),
  {
    id: "introduction",
    kind: "file",
    src: introVideo.src,
    title: introVideo.title,
    summary: `A ${introVideo.duration} introduction from Dr Karthikeya.`,
    tag: "Introduction",
    thumbnail: introVideo.poster,
    portrait: true,
  },
];

/** The YouTube channel that publishes the doctor's videos (checked with YouTube oEmbed, Dec 2026). */
export const youtubeChannel = { name: "CARE Hospitals", url: "https://www.youtube.com/@CAREHospitalsIndia" };

/** The doctor's own Instagram profile. Null until confirmed (see docs/LAUNCH-CHECKLIST.md); the card is hidden while null. */
export const instagramProfile: string | null = null;

/**
 * Instagram posts or reels to embed, as their public URLs, e.g. https://www.instagram.com/reel/ABC123/.
 * Not added yet: no confirmed account was found.
 */
export const instagramPosts: InstagramPost[] = [];
