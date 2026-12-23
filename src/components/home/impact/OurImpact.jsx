import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CountUp from "@/components/motion/CountUp";
import Heading from "@/components/motion/Heading";
import InView from "@/components/motion/InView";
import Photo from "@/components/motion/Photo";
import { impact } from "@/content/home";
import { photos } from "@/content/photos";
import "./OurImpact.css";

export default function OurImpact() {
  return (
    <section className="impact" aria-labelledby="impact-title">
      <div className="impact-layout">
        <Photo
          photo={photos.greeting}
          sizes="(max-width: 720px) 90vw, 45vw"
          focus="45% 40%"
          className="impact-photo"
        />

        <div className="impact-panel">
          <Heading id="impact-title" text="The work *in numbers*" />
          <p className="text impact-lead">
            Behind each number is a person, a family or a community finding new
            opportunities.
          </p>

          <ul className="impact-stats">
            {impact.map(({ value, label }, index) => (
              <InView as="li" effect="rule" key={label} delay={index * 120}>
                <strong>
                  <CountUp value={value} />+
                </strong>
                <span>{label}</span>
              </InView>
            ))}
          </ul>

          <Link href="/about#impact" className="impact-link">
            See all our numbers
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
