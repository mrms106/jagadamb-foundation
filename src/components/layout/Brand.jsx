import Image from "next/image";
import Link from "next/link";
import { ORG_NAME } from "@/content/site";

/** The official logo with the name beside it. Used in the header and footer. */
export default function Brand({ size, tagline, className = "", onClick }) {
  return (
    <Link
      href="/"
      className={`brand ${className}`}
      onClick={onClick}
      aria-label={`${ORG_NAME} home`}
    >
      <Image
        className="brand-logo"
        src="/logo-small.png"
        alt=""
        width={size}
        height={size}
        loading="eager"
        sizes={`${size}px`}
      />
      <span className="brand-text">
        <span className="brand-name">
          Jagdamb
          <br />
          Social Foundation
        </span>
        {tagline && <span className="brand-tagline">{tagline}</span>}
      </span>
    </Link>
  );
}
