import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/sections/shared/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How this website handles the information you send in an appointment request.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy-policy"
      updated="16 December 2026"
      sections={[
        {
          heading: "What we collect",
          body: [
            "When you send an appointment request, we receive the details you enter: your name, phone number, optional email address, preferred hospital and date, the reason for your visit and any message you write.",
            "We do not ask for medical records through this website. Please bring reports to your consultation instead.",
          ],
        },
        {
          heading: "How it is used",
          body: [
            "Your details are used only to contact you about your appointment. They are not sold, shared for marketing or used for advertising.",
            `Requests are delivered by email to the practice (${siteConfig.contact.email}). If email delivery is unavailable, the form opens your own email app so you can send the request yourself.`,
          ],
        },
        {
          heading: "Third-party services",
          body: [
            "On the Media page, YouTube videos are embedded in privacy-enhanced mode and load only when you press play, and any Instagram posts are loaded from Instagram. Maps are provided by Google Maps. These services have their own privacy policies.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            `To correct or delete information you have sent, call ${siteConfig.contact.phone} or email ${siteConfig.contact.email}.`,
          ],
        },
      ]}
    />
  );
}
