import Image from "next/image";
import InView from "@/components/motion/InView";
import "./PhotoCluster.css";

/**
 * One large photo with small round photos in orange rings on its edge, as in
 * the foundation's printed profile. The rings draw and the circles grow every
 * time it is seen. The round photos need to be square.
 */
export default function PhotoCluster({ main, circles, flip = false, className = "" }) {
  return (
    <InView effect="cluster" className={`cluster ${flip ? "cluster-flip" : ""} ${className}`}>
      <div className="cluster-main">
        <Image src={main.image} alt={main.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
      </div>
      {circles.map(({ image, alt }) => (
        <div key={alt} className="cluster-circle">
          <div>
            <Image src={image} alt={alt} fill sizes="240px" />
          </div>
          <Ring />
        </div>
      ))}
    </InView>
  );
}

/** The orange ring around a round photo. */
export function Ring() {
  return (
    <svg className="ring" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="48" pathLength="1" />
    </svg>
  );
}
