import CountUp from "@/components/motion/CountUp";
import InView from "@/components/motion/InView";
import { impactStats, livesSupported } from "@/content/site";
import "./ImpactNumbers.css";

/** All impact numbers, counted up each time they are seen. */
export default function ImpactNumbers() {
  return (
    <>
      <ul className="stats">
        {impactStats.map((stat, index) => (
          <InView
            as="li"
            effect="rule"
            key={stat.label}
            className="stat"
            delay={(index % 3) * 120}
          >
            <span className="stat-value">
              <CountUp value={stat.value} />+
            </span>
            <span className="stat-label">{stat.label}</span>
            <span className="stat-area">{stat.area}</span>
          </InView>
        ))}
      </ul>
      <p className="stat-wide">
        <span className="stat-value">
          <CountUp value={livesSupported.value} />+
        </span>
        <span className="stat-label">{livesSupported.label}</span>
      </p>
    </>
  );
}
