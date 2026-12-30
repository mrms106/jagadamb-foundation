import Image from "next/image";
import Heading from "@/components/motion/Heading";
import InView from "@/components/motion/InView";
import ScrollScene from "@/components/motion/ScrollScene";
import { Ring } from "@/components/ui/PhotoCluster";
import { photos } from "@/content/photos";
import "./FloodRelief.css";

/** The Sangli floods: the water in front of the photo goes down while scrolling. */
export default function FloodRelief() {
  return (
    <section className="flood" aria-labelledby="flood-title">
      <ScrollScene className="flood-photo" from="start 85%" to="end 75%">
        <Image src={photos.sangliFlood.image} alt={photos.sangliFlood.alt} fill sizes="100vw" />
        <svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
          <path className="water-back" d="M-200 50q50-36 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0V420H-200Z" />
          <path className="water-front" d="M-200 80q50-36 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0V420H-200Z" />
        </svg>
      </ScrollScene>
      <div className="flood-text">
        <div className="wrap split">
          <div>
            <Heading id="flood-title" text="When the water rose *in Sangli*" />
            <p className="text">
              Families hit by the floods in Sangli received food supplies, cooked meals and drinking water.
            </p>
            <InView className="fodder">
              <h3>Fodder in Yedgaon</h3>
              <p>Cattle need care too. Free fodder and water were given in Yedgaon.</p>
            </InView>
          </div>
          <InView effect="cluster" className="flood-circle cluster">
            <div className="cluster-circle">
              <div>
                <Image src={photos.floodHouse.image} alt={photos.floodHouse.alt} fill sizes="420px" />
              </div>
              <Ring />
            </div>
          </InView>
        </div>
      </div>
    </section>
  );
}
