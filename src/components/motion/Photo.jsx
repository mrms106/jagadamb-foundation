import Image from "next/image";
import InView from "./InView";

/**
 * A photo from content/photos.js. It opens like a rising sun and then moves
 * a little slower than the page. Size and shape come from className.
 */
export default function Photo({ photo, sizes, focus, className = "", children }) {
  return (
    <InView effect="sunrise" className={`photo ${className}`}>
      <div className="photo-open">
        <Image
          src={photo.image}
          alt={photo.alt}
          fill
          sizes={sizes}
          className="photo-drift"
          style={focus && { objectPosition: focus }}
        />
      </div>
      {children}
    </InView>
  );
}
