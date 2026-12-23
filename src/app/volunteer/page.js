import PageMain from "@/components/layout/PageMain";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import VolunteerJoin from "@/components/volunteer/VolunteerJoin";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Become a Volunteer",
  description:
    "Volunteer with Jagdamb Social Foundation in education, environment, healthcare, skill development, women empowerment and relief work. Fill in the form to join.",
  path: "/volunteer",
  preview: "volunteer",
  previewAlt: "Young saplings on open land beside the Jagdamb logo",
});

export default function VolunteerPage() {
  return (
    <PageMain>
      <PageHero
        name="Volunteer"
        path="/volunteer"
        title="Give your time. *Do Seva.*"
        lead="Tell us how you would like to help. It takes about two minutes."
        photo={photos.plantation}
      >
        <Button href="#volunteer-form">Fill in the form</Button>
      </PageHero>
      <VolunteerJoin />
    </PageMain>
  );
}
