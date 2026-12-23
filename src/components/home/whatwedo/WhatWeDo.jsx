import SectionIntro from "@/components/ui/SectionIntro";
import { initiatives } from "@/content/home";
import AreaBranch from "./AreaBranch";
import InitiativeCard from "./InitiativeCard";
import "./WhatWeDo.css";

export default function WhatWeDo() {
  return (
    <section className="what-we-do" aria-labelledby="what-title">
      <div className="wrap">
        <SectionIntro
          center
          id="what-title"
          title="Our social work, *from schools to communities*"
        />
      </div>
      <AreaBranch />
      <div className="initiatives">
        {initiatives.map((initiative) => (
          <InitiativeCard key={initiative.title} {...initiative} />
        ))}
      </div>
    </section>
  );
}
