import Heroslider from "./heroslider/heroslider"
import HeroHighlights from "./heroslider/HeroHighlights"
import Challenges from "./challenge/ChallengeSection"
import WhatweDO from "./whatwedo/WhatWeDo"
export default function Home() {
  return (
    <main className="home">
        <Heroslider />
        <HeroHighlights />
        <Challenges />
        <WhatweDO />
    </main>
  );
}