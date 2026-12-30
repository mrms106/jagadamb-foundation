import { ArrowRight } from "lucide-react";
import PageMain from "@/components/layout/PageMain";
import FloodRelief from "@/components/relief/FloodRelief";
import Kitchens from "@/components/relief/Kitchens";
import ReliefRoad from "@/components/relief/ReliefRoad";
import AskUs from "@/components/ui/AskUs";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "COVID-19 and Flood Relief",
  description:
    "15,000+ grain kits, kitchens for 1,000 people a day, supplies for 865 tribal families and help for families in the Sangli floods in Maharashtra.",
  path: "/relief",
  preview: "relief",
  previewAlt: "Health safety kits being handed over beside the Jagdamb logo",
});

export default function ReliefPage() {
  return (
    <PageMain>
      <PageHero
        name="Relief"
        path="/relief"
        title="In hard times, *we stand together.*"
        lead="Food, supplies and care for people who suddenly needed them, during COVID-19 and in the floods."
        photo={photos.hospitalKits}
      >
        <Button href="/volunteer" Icon={ArrowRight}>
          Help as a volunteer
        </Button>
      </PageHero>
      <Kitchens />
      <ReliefRoad />
      <FloodRelief />
      <AskUs id="relief-ask-title" title="Does someone near you *need help?*">
        Tell us who, where and what is needed. You can also call to offer supplies,
        a vehicle or your time.
      </AskUs>
    </PageMain>
  );
}
