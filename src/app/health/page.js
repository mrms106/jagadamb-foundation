import { Phone } from "lucide-react";
import ArogyaCard from "@/components/health/ArogyaCard";
import BloodCamps from "@/components/health/BloodCamps";
import Camps from "@/components/health/Camps";
import HeartLine from "@/components/health/HeartLine";
import PageMain from "@/components/layout/PageMain";
import AskUs from "@/components/ui/AskUs";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import { photos } from "@/content/photos";
import { contact } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Health Camps and Arogya Card",
  description:
    "Jagdamb Arogya health screening, the Arogya Card, hearing aids for about 1,200 people and 48 blood donation camps by Jagdamb Social Foundation.",
  path: "/health",
  preview: "health",
  previewAlt: "Elderly people at a hearing aid camp beside the Jagdamb logo",
});

export default function HealthPage() {
  return (
    <PageMain>
      <PageHero
        name="Health"
        path="/health"
        title="Good health should not be *far away.*"
        lead="Check-ups, hearing aids and blood donation camps, held close to where people live."
        photo={photos.hearingCamp}
      >
        <Button href={contact.phoneHref} Icon={Phone}>
          Ask about our camps
        </Button>
      </PageHero>
      <HeartLine />
      <ArogyaCard />
      <BloodCamps />
      <Camps />
      <AskUs id="health-ask-title" title="Please call *before you come*">
        Dates and services can change. Call us first and we will tell you what is available and where.
      </AskUs>
    </PageMain>
  );
}
