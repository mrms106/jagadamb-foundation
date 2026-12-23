import Image from "next/image";
import { ORG_NAME } from "@/content/site";
import "./SiteLoader.css";

/** Opening animation. Pure CSS, so it always clears even if scripts fail. */
export default function SiteLoader() {
  return (
    <div className="site-loader" aria-hidden="true">
      <span className="site-loader-logo">
        <Image
          src="/logo-small.png"
          alt=""
          width={160}
          height={160}
          loading="eager"
          sizes="160px"
        />
      </span>
      <span className="site-loader-name">{ORG_NAME}</span>
    </div>
  );
}
