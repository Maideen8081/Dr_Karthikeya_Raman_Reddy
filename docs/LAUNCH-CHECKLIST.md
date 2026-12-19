# Launch checklist — confirm with the doctor

| Item | Current value on site | Why confirm |
| --- | --- | --- |
| Experience | "10 years" | CARE profile says 10; older listings say 9, directories 14–20 |
| Sunrise consultation days | Morning 8–9 AM, evening 5–7 PM; "days vary, call first" | Days were not supplied |
| Hospital name spelling | "Shreshta Sunrise Hospital" | Form uses both Shreshta and Shrestha |
| Public email | karthikeyaraman.b@gmail.com | Form labels it an agency contact |
| WhatsApp | Not shown | No patient WhatsApp number supplied |
| Video consultations | "Not offered at present" | Unconfirmed |
| Instagram / YouTube | Media page shows the intro video and all 15 YouTube videos found (his own channel @drkarthikeyaramanreddy, Sunrise Hospitals Shamshabad, CARE Hospitals, Volga Health); Instagram section hidden | No Instagram account found (searched Dec 2026). Ask the doctor for his handle. Add the profile URL to `instagramProfile` and post/reel URLs to `instagramPosts` in src/data/videos.ts |
| Fees | "Desk will tell you" | Not supplied |
| Procedures performed | Card hidden (`achievements` in src/data/home.ts, value null) | Need the doctor's own count, e.g. total endoscopies/ERCPs to date |
| Patient reviews | Five real Google reviews on the home page (`src/data/reviews.ts`); hero card still hidden | Owner asked for them on 16 Dec 2026 (4.9 from 15 reviews). Refresh rating, count and reviews from the Google profile before launch |
| Research / thesis | Not on the site | Yashoda profile reportedly lists a DrNB thesis on NAFLD in type 2 diabetes and an MD thesis on lipid profiles in CKD; confirm titles with the doctor, then add to the About page |
| Condition & procedure copy | 9 condition pages, 10 procedure pages, all from the doc's care groups and procedure list | General patient information written for the site. Ask the doctor to review it, especially the new "Pancreatic & bile duct tumours" page and the "Risks and alternatives" text on each procedure |
| Symptom finder copy | Live on home page (`src/data/symptoms.ts`) | General information; ask the doctor to review the wording |
| Awards | Not shown | Best Case Presentation (ISG 2022), APJ Abdul Kalam Excellence Award (2024): need certificates |
| Publications | Not shown | 2016 papers are a possible match, authorship unconfirmed |
| Portraits | AI-retouched versions from previous site | Get original high-resolution photos and reuse permission |
| Google Maps pins | Search links | Get exact share links for both hospitals |
| Domain | drkarthikeyaramanreddy.com (placeholder) | Set NEXT_PUBLIC_SITE_URL to the real domain |
| Resend | Not configured | Set RESEND_API_KEY + verified APPOINTMENT_FROM_EMAIL |
