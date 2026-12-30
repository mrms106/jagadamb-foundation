import InView from "@/components/motion/InView";

/** Two lines of hills that rise in front of the page above the footer. */
export default function FooterHills() {
  return (
    <InView effect="hills" className="footer-hills" aria-hidden="true">
      <svg viewBox="0 0 1200 160" preserveAspectRatio="none">
        <path d="M0 104C150 40 300 34 470 84S780 128 930 70S1120 30 1200 58V170H0Z" />
        <path d="M0 128C200 84 330 84 520 122S880 150 1200 112V170H0Z" />
      </svg>
    </InView>
  );
}
