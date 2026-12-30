import { pages } from "@/content/navigation";
import { siteConfig } from "@/lib/seo";

// Every page in the menu, with the same ending slash as the live pages. The thank-you page is left out on purpose.
export default function sitemap() {
  return pages.map(({ href }) => ({
    url: `${siteConfig.url}${href === "/" ? "/" : `${href}/`}`,
  }));
}
export const dynamic = "force-static";