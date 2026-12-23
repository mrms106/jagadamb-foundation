"use client";

import { useState } from "react";
import Image from "next/image";
import ProgramItem from "./ProgramItem";

/** The list of programmes, with the photo of the open one beside it. */
export default function ProgramExplorer({ programs }) {
  const [open, setOpen] = useState(0);
  // The photo of the last opened programme stays when everything is closed.
  const [active, setActive] = useState(0);

  const toggle = (index) => {
    setOpen(index === open ? null : index);
    setActive(index);
  };

  return (
    <div className="programs-layout">
      <div>
        {programs.map((program, index) => (
          <ProgramItem
            key={program.title}
            program={program}
            id={`program-${index}`}
            isOpen={index === open}
            onToggle={() => toggle(index)}
          />
        ))}
      </div>

      <div className="programs-photo">
        {programs.map(({ title, photo }, index) => (
          <Image
            key={title}
            src={photo.image}
            alt={photo.alt}
            fill
            sizes="(max-width: 720px) 1px, 46vw"
            className={index === active ? "is-active" : ""}
            aria-hidden={index !== active}
          />
        ))}
      </div>
    </div>
  );
}
