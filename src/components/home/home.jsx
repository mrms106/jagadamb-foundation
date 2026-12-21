import Heroslider from "./heroslider/heroslider"
import HeroHighlights from "./heroslider/HeroHighlights"
import Challenges from "./challenge/ChallengeSection"
export default function Home() {
  return (
    <main className="home">
        <Heroslider />
        <HeroHighlights />
        <Challenges />
    </main>
  );
}