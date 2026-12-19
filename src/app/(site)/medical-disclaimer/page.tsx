import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/sections/shared/LegalPage";

export const metadata = pageMetadata({
  title: "Medical disclaimer",
  description: "Information on this website is general patient education and does not replace a medical consultation.",
  path: "/medical-disclaimer",
});

export default function MedicalDisclaimerPage() {
  return (
    <LegalPage
      title="Medical disclaimer"
      path="/medical-disclaimer"
      updated="16 December 2026"
      sections={[
        {
          heading: "General information only",
          body: [
            "The content on this website is for general education about digestive, liver and pancreatic conditions and procedures. It is not a diagnosis and does not replace an examination by a qualified doctor.",
            "Treatment decisions depend on your own history, examination and test results. Do not start, stop or change any medicine based on this website.",
          ],
        },
        {
          heading: "Emergencies",
          body: [
            `If you vomit blood, pass black or bloody stools, develop jaundice with fever, have severe abdominal pain or cannot swallow, go to the nearest hospital emergency department or call ${siteConfig.contact.emergency}. Do not wait for an outpatient appointment or a reply to an online request.`,
          ],
        },
        {
          heading: "Results and availability",
          body: [
            "Outcomes of any procedure vary from person to person, and no specific result is promised. Procedure availability, timings and fees are set by each hospital and may change.",
          ],
        },
        {
          heading: "External content",
          body: [
            "Videos published by hospitals and other channels, and links to other websites, are provided for convenience. Their content belongs to their owners.",
          ],
        },
      ]}
    />
  );
}
