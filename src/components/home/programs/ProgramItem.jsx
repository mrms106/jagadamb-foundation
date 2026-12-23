import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import InView from "@/components/motion/InView";

/** One programme that opens and closes. On phones its photo is inside. */
export default function ProgramItem({ program, id, isOpen, onToggle }) {
  const { title, subtitle, text, photo, href } = program;

  return (
    <InView effect="rule" className={`program ${isOpen ? "is-open" : ""}`}>
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={onToggle}
        >
          {title}
          <Plus size={20} aria-hidden="true" />
        </button>
      </h3>
      <div
        id={id}
        role="region"
        aria-labelledby={`${id}-button`}
        className="program-details"
        inert={!isOpen}
      >
        <div>
          <p className="program-subtitle">{subtitle}</p>
          <p>{text}</p>
          <Link href={href} className="program-link">
            See this work
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <div className="program-photo">
            <Image src={photo.image} alt={photo.alt} fill sizes="90vw" />
          </div>
        </div>
      </div>
    </InView>
  );
}
