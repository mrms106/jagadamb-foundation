import Image from "next/image";
import "./SiteLoader.css";

/** Opening animation. Pure CSS, so it always clears even if scripts fail. */
export default function SiteLoader() {
  return (
    <div className="site-loader" aria-hidden="true">
      <div className="site-loader-mark">
        <span className="site-loader-ring" />
        <Image
          src="/emblem.png"
          alt=""
          width={150}
          height={142}
          loading="eager"
          unoptimized
        />
      </div>
      <span className="site-loader-name">Jagdamb Social Foundation</span>
      <span className="site-loader-bar" />
    </div>
  );
}
