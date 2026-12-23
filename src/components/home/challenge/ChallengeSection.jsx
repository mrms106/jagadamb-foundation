import SectionIntro from "@/components/ui/SectionIntro";
import { challenges } from "@/content/home";
import ChallengeCard from "./ChallengeCard";
import "./ChallengeSection.css";

export default function ChallengeSection() {
  return (
    <section className="section" aria-labelledby="challenge-title">
      <div className="wrap">
        <SectionIntro
          center
          id="challenge-title"
          title="Communities need more than *one-time help*"
          text="Lasting change comes from consistent effort in education, health, livelihoods and the environment, so that people are empowered and communities grow stronger."
        />
        <div className="challenge-list">
          {challenges.map((challenge) => (
            <ChallengeCard key={challenge.title} {...challenge} />
          ))}
        </div>
      </div>
    </section>
  );
}
