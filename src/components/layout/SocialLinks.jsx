import { socials } from "@/content/socials";
import { ORG_NAME } from "@/content/site";

export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`social-links ${className}`}>
      {socials.map(({ name, href, Icon, className: brand }) => (
        <li key={name}>
          <a
            href={href}
            className={`social-link ${brand}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${ORG_NAME} on ${name}`}
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
