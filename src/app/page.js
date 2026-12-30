import Home from "../components/home/home";
import { pageMetadata, siteConfig } from "@/lib/seo";

export const metadata = pageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
  preview: "home",
  previewAlt: "Smiling school children beside the Jagdamb logo",
});

export default function Page() {
  return <Home />;
}
