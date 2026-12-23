import Heading from "@/components/motion/Heading";
import { areas, contact } from "@/content/site";

/** Beside the form: the areas a volunteer can help in. */
export default function VolunteerAside() {
  return (
    <div className="volunteer-aside">
      <Heading id="form-title" text="Join as a *volunteer*" />
      <p className="text">You can help in any of these areas:</p>
      <ul>
        {areas.map(({ id, title, tagline }) => (
          <li key={id}>
            <strong>{title}</strong>
            <span>{tagline}</span>
          </li>
        ))}
      </ul>
      <p className="text">
        Have a question first? Call{" "}
        <a href={contact.phoneHref}>{contact.phone}</a>.
      </p>
    </div>
  );
}
