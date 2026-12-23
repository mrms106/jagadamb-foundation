import ContactMessage from "@/components/contact/ContactMessage";
import ContactWays from "@/components/contact/ContactWays";
import PageMain from "@/components/layout/PageMain";
import PageHero from "@/components/ui/PageHero";
import { photos } from "@/content/photos";
import { contact } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact Jagdamb Social Foundation in Baramati. Call ${contact.phone}, send an email or write to us about volunteering, CSR and support.`,
  path: "/contact",
  preview: "contact",
  previewAlt: "Group photo from a hearing aid distribution programme beside the Jagdamb logo",
});

export default function ContactPage() {
  return (
    <PageMain>
      <PageHero
        name="Contact Us"
        path="/contact"
        title="Let us *talk.*"
        lead="To volunteer, partner with us or ask for support, call, email or send a message."
        photo={photos.hearingAid}
      />
      <ContactWays />
      <ContactMessage />
    </PageMain>
  );
}
