// Real Google reviews from the doctor's Google Business Profile, copied word for word (December 2026).
// Update the rating and count when the profile changes.
/** `date` is the approximate month Google shows for the review (it only gives relative times). */
export type Review = { name: string; rating: number; date: string; text: string };

export const googleProfile = {
  rating: 4.9,
  count: 15,
  url: "https://www.google.com/maps/place/CARE+Hospitals+:+Dr.+Karthikeya+Raman+Reddy/data=!4m2!3m1!1s0x3bcb933d6dd228b5:0x5ed511800fd98f29",
  writeUrl: "https://share.google/CpqxD4lLx5KubEWRn",
};

export const reviews: Review[] = [
  {
    name: "Surya Janardhan",
    rating: 5,
    date: "Aug 2026",
    text: "Dr Karthikeya, Gastro enterologist treated my wife Vishnu Priya, 62 yrs with all the patience, compassion, empathy required and gave her the best treatment for coming out of her acute diarrhea and severe Colitis. She underwent Colonoscopy and upper Endoscopy and got able guidance from him before coming to normalcy. Big thanks to the Doctor!",
  },
  {
    name: "Konda Venkatesh",
    rating: 5,
    date: "Apr 2026",
    text: "Dr. Karthikeya Ramana Reddy treated my father with Acute Pancreatitis with Multiple Organ Dysfunction Syndrome. He was able to identify the issue quickly and took proper steps to resolve the issue. He explained the problem clearly to us and made us understood the severity and next steps to be taken. Over all they took proper care and treatment to recover quickly. Thanks to the Karthikeya Sir.",
  },
  {
    name: "Ranadheer Yatapolu",
    rating: 5,
    date: "Feb 2026",
    text: "The doctor has explained everything in great detail, what the causes of the disease are, what seriousness it is, how it should be treated. He was very patient, very supportive. The staff are kind and friendly, professional, overall treatment and facilities truly world-class. I'm very satisfied with the care provided. Thanks to the doctor Karthikeya",
  },
  {
    name: "Raj Kumar",
    rating: 5,
    date: "Feb 2026",
    text: "This is the first time I met Kartikeya sir. Need to appreciate their patience in rightly diagnosing the patient. We are very happy with the kind of guidance he has given both medically and diet wise...",
  },
  {
    name: "vinay nedanoori",
    rating: 5,
    date: "Dec 2025",
    text: "My father underwent a treatment of endoscopy as he has got issues on his foot pipe and blood was oozing out and creating problem... Doctor explained the problem and explained the process how to cure the problem. He did endoscopy and applied bands on the problematic areas",
  },
];
