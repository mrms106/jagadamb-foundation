import { cacheLife } from "next/cache";
import MapCard from "@/components/ui/MapCard";
import { pages, projectLinks } from "@/content/navigation";
import { ORG_NAME } from "@/content/site";
import { socials } from "@/content/socials";
import Brand from "./Brand";
import FooterContact from "./FooterContact";
import FooterLinks from "./FooterLinks";
import SocialLinks from "./SocialLinks";
import "./Footer.css";

// Cached so the page can be built ahead of time; refreshes about once a day.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Brand size={110} className="footer-brand" />
            <p className="footer-about">
              {ORG_NAME} works for education, healthcare, women empowerment,
              skill development, environmental conservation and humanitarian
              relief.
            </p>
            {socials.length > 0 && <SocialLinks className="footer-socials" />}
          </div>
          <MapCard zoom={13} />
        </div>

        <div className="footer-columns">
          <FooterLinks title="Pages" links={pages} />
          <FooterLinks title="Our work" links={projectLinks} />
          <FooterContact />
        </div>

        <p className="footer-bottom">
          © {year} {ORG_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
