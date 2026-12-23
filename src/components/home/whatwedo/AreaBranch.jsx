import Link from "next/link";
import ScrollScene from "@/components/motion/ScrollScene";
import { areas } from "@/content/site";
import "./AreaBranch.css";

/**
 * The homepage's scroll moment: a branch grows out of the line at the side
 * and the six areas of work join it one by one.
 */
export default function AreaBranch() {
  return (
    <ScrollScene className="branch" from="start 88%" to="end 58%">
      <span className="branch-line" aria-hidden="true" />
      <ul className="wrap">
        {areas.map(({ id, title, marathi }) => (
          <li key={id} data-step>
            <Link href={`/projects#${id}`}>
              <span className="branch-marathi" lang="mr">
                {marathi}
              </span>
              <span className="branch-title">{title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </ScrollScene>
  );
}
