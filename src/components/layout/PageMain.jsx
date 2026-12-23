import { ViewTransition } from "react";
import GrowingLine from "@/components/motion/GrowingLine";

/**
 * Wraps the content of every page: the target of the skip link, the smooth
 * change between pages and the growing line at the side.
 */
export default function PageMain({ className = "", line = true, children }) {
  return (
    <ViewTransition enter="page-enter" exit="page-leave" default="none">
      <main id="main-content" className={`page-main ${className}`}>
        {children}
        {line && <GrowingLine />}
      </main>
    </ViewTransition>
  );
}
