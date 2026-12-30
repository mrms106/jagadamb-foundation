import { ArrowUp } from "lucide-react";
import InView from "@/components/motion/InView";
import { explorePages, involvedPages, projectLinks } from "@/content/navigation";
import { ORG_NAME, developer } from "@/content/site";
import { socials } from "@/content/socials";
import Brand from "./Brand";
import FooterContact from "./FooterContact";
import FooterHills from "./FooterHills";
import FooterLinks from "./FooterLinks";
import SocialLinks from "./SocialLinks";
import "./Footer.css";

// Read while the site is built, so the year changes with the next upload.
async function getCurrentYear() {
  return new Date().getFullYear();
}

/** The end of every page: who we are, how to reach us and all links. */
export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="site-footer">
      <FooterHills />
      <div className="wrap">
        <div className="footer-top">
          <InView effect="footer" className="footer-who">
            <Brand size={76} className="footer-brand" />
            <p className="footer-about">
              Since 2020, we have worked with people in Maharashtra for better
              schools, greener land, good health and{" "}
              <em>skills that earn a living.</em>
            </p>
            {socials.length > 0 && <SocialLinks className="footer-socials" />}
          </InView>
          <FooterContact />
        </div>

        <div className="footer-columns">
          <FooterLinks title="Explore" links={explorePages} />
          <FooterLinks title="Get involved" links={involvedPages} />
          <FooterLinks title="Our work" links={projectLinks} wide />
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {ORG_NAME}. All rights reserved.
          </p>
          <p>
            Developed by <strong>{developer}</strong>
          </p>
          <a href="#main-content" className="footer-link">
            Back to top
            <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
