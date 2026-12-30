import AreaList from "@/components/about/AreaList";
import BeliefBand from "@/components/about/BeliefBand";
import Inspiration from "@/components/about/Inspiration";
import People from "@/components/about/People";
import Places from "@/components/about/Places";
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
    "An NGO in Baramati, established in 2020 and inspired by Hon. MP Dr. Amol Kolhe. Our work has reached Junnar, Khed, Ambegaon, Shirur, Hadapsar, Bhosari and Sangli.",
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
      <People />
      <Inspiration />
      <AreaList />
      <Places />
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
