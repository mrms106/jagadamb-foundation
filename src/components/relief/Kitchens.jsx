import Heading from "@/components/motion/Heading";
import ScrollScene from "@/components/motion/ScrollScene";
import PhotoCluster from "@/components/ui/PhotoCluster";
import { kitchen } from "@/content/relief";
import "./Kitchens.css";

/** The kitchens: one plate for each day of the month, served while scrolling. */
export default function Kitchens() {
  return (
    <section className="section section-white" aria-labelledby="kitchen-title">
      <div className="wrap split">
        <PhotoCluster {...kitchen.photos} />
        <div>
          <Heading id="kitchen-title" text="1,000 people a day, *for a month*" />
          <p className="text kitchen-text">
            During COVID-19, community kitchens in Hadapsar and Bhosari cooked and
            served meals every day. One plate here stands for one day.
          </p>
          <ScrollScene className="plates" from="start 88%" to="end 66%" aria-hidden="true">
            {Array.from({ length: kitchen.days }, (_, day) => (
              <span key={day} data-step />
            ))}
          </ScrollScene>
        </div>
      </div>
    </section>
  );
}
