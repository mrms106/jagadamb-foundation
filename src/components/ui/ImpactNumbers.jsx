import CountUp from "./CountUp";
import Reveal from "./Reveal";
import { impactStats, livesSupported } from "@/lib/site";
import "./pages.css";

export default function ImpactNumbers() {
  return (
    <>
      <div className="stats-grid">
        {impactStats.map((stat, index) => (
          <Reveal key={stat.label} className="stat" delay={(index % 3) * 90}>
            <span className="stat-value">
              <CountUp value={stat.value} />+
            </span>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-area">{stat.area}</span>
          </Reveal>
        ))}
      </div>
      <Reveal className="stat-wide">
        <span className="stat-value">
          <CountUp value={livesSupported.value} />+
        </span>
        <span className="stat-label">{livesSupported.label}</span>
      </Reveal>
    </>
  );
}
