import CountUp from "@/components/motion/CountUp";
import Heading from "@/components/motion/Heading";
import InView from "@/components/motion/InView";
import PhotoCluster from "@/components/ui/PhotoCluster";
import { csrPhotos, csrProof } from "@/content/csr";
import "./PartnerProof.css";

/** What companies have already helped with. */
export default function PartnerProof() {
  return (
    <section className="section section-cream" aria-labelledby="proof-title">
      <div className="wrap split">
        <div>
          <Heading id="proof-title" text="Companies *already part of it*" />
          <ul className="proof">
            {csrProof.map(({ value, plus, title, text }) => (
              <InView as="li" effect="rule" key={title}>
                <h3>
                  <span>
                    <CountUp value={value} />
                    {plus && "+"}
                  </span>{" "}
                  {title}
                </h3>
                <p>{text}</p>
              </InView>
            ))}
          </ul>
        </div>
        <PhotoCluster {...csrPhotos} flip />
      </div>
    </section>
  );
}
