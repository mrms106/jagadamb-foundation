import AreaList from "@/components/about/AreaList";
import BeliefBand from "@/components/about/BeliefBand";
import Inspiration from "@/components/about/Inspiration";
import StorySteps from "@/components/about/StorySteps";
import JoinMovement from "@/components/home/join/JoinMovement";
import PageMain from "@/components/layout/PageMain";
import ImpactNumbers from "@/components/ui/ImpactNumbers";
import PageHero from "@/components/ui/PageHero";
import SectionIntro from "@/components/ui/SectionIntro";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Jagdamb Social Foundation is inspired by the vision of Hon. MP Dr. Amol Kolhe and works for an educated, healthy, self-reliant and environmentally conscious society.",
  path: "/about",
  preview: "about",
  previewAlt: "Painted entrance of a village primary school beside the Jagdamb logo",
});

export default function AboutPage() {
  return (
    <PageMain>
      <PageHero
        name="About Us"
        path="/about"
        title="Social change begins with *Seva.*"
        lead="Seva, compassion and collective responsibility are at the root of everything Jagdamb Social Foundation does."
        photo={photos.schoolMural}
      />
      <StorySteps />
      <BeliefBand />
      <Inspiration />
      <AreaList />
      <section
        id="impact"
        className="section section-white"
        aria-labelledby="impact-title"
      >
        <div className="wrap">
          <SectionIntro id="impact-title" title="Our impact *so far*" />
          <ImpactNumbers />
        </div>
      </section>
      <JoinMovement />
    </PageMain>
  );
}
