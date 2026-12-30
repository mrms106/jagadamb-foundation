import CountUp from "@/components/motion/CountUp";
import Heading from "@/components/motion/Heading";
import Photo from "@/components/motion/Photo";
import ScrollScene from "@/components/motion/ScrollScene";
import { blood } from "@/content/health";
import { photos } from "@/content/photos";
import "./BloodCamps.css";

/** Blood donation: a drop that fills while scrolling, with the numbers. */
export default function BloodCamps() {
  return (
    <section className="blood" aria-labelledby="blood-title">
      <Photo photo={photos.bloodCamp} sizes="(max-width: 900px) 100vw, 50vw" className="blood-photo" />
      <ScrollScene className="blood-text" from="start 80%" to="center 50%">
        <svg className="blood-drop" viewBox="0 0 100 130" aria-hidden="true">
          <clipPath id="drop">
            <path d="M50 3C50 3 6 55 6 84a44 44 0 0 0 88 0C94 55 50 3 50 3Z" />
          </clipPath>
          <g clipPath="url(#drop)">
            <rect width="100" height="130" className="drop-empty" />
            <path
              className="drop-level"
              d="M-100 20q12.5-12 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0V150H-100Z"
            />
          </g>
          <path className="drop-edge" d="M50 3C50 3 6 55 6 84a44 44 0 0 0 88 0C94 55 50 3 50 3Z" />
        </svg>
        <div>
          <Heading id="blood-title" text="A sleeve rolled up *for a stranger*" />
          <dl>
            {blood.map(({ value, plus, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <CountUp value={value} />
                  {plus && "+"}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </ScrollScene>
    </section>
  );
}
