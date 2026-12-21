import Heroslider from "./heroslider/heroslider"
import HeroHighlights from "./heroslider/HeroHighlights"
export default function Home() {
  return (
    <main className="home">
        <Heroslider />
        <HeroHighlights />
    </main>
  );
}