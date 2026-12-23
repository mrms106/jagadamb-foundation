import Heroslider from "./heroslider/heroslider"
import HeroHighlights from "./heroslider/HeroHighlights"
import Challenges from "./challenge/ChallengeSection"
import WhatweDO from "./whatwedo/WhatWeDo"
import Ourprograms from "./programs/OurPrograms"
import OurImapact from "./impact/OurImpact"
import StoriesOfHope from "./stories/StoriesOfHope"
import JoinMovement from "./join/JoinMovement"
export default function Home() {
  return (
    <main id="main-content" className="home">
        <Heroslider />
        <HeroHighlights />
        <Challenges />
        <WhatweDO />
        <Ourprograms />
        <OurImapact />
        <StoriesOfHope />
        <JoinMovement />
    </main>
  );
}