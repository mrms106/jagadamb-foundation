import PageMain from "@/components/layout/PageMain";
import HeroSlider from "./hero/HeroSlider";
import HeroHighlights from "./hero/HeroHighlights";
import ChallengeSection from "./challenge/ChallengeSection";
import WhatWeDo from "./whatwedo/WhatWeDo";
import OurPrograms from "./programs/OurPrograms";
import CareAndRelief from "./care/CareAndRelief";
import OurImpact from "./impact/OurImpact";
import FromTheField from "./field/FromTheField";
import JoinMovement from "./join/JoinMovement";

export default function Home() {
  return (
    <PageMain className="home">
      <HeroSlider />
      <HeroHighlights />
      <ChallengeSection />
      <WhatWeDo />
      <OurPrograms />
      <CareAndRelief />
      <OurImpact />
      <FromTheField />
      <JoinMovement />
    </PageMain>
  );
}
