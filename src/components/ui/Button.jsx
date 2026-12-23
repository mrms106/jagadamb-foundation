import Link from "next/link";
import "./Button.css";

/**
 * The one button style of the site. variant: "solid" or "plain".
 * Use it for links; for form buttons, use the same class names.
 */
export default function Button({ href, variant = "solid", Icon, children }) {
  const className = `button button-${variant}`;
  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon size={18} aria-hidden="true" />}
    </>
  );

  // Page links use Next.js navigation; #, tel: and mailto: are normal links.
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <a href={href} className={className}>
      {content}
    </a>
  );
}
