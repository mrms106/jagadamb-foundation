import "./globals.css";

import { Mukta } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import PhoneBar from "@/components/layout/PhoneBar";
import SiteLoader from "@/components/layout/SiteLoader";
import JsonLd from "@/components/seo/JsonLd";
import { siteSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/seo";

// Latin letters load first. Marathi letters load only on pages that show them.
const mukta = Mukta({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-mukta",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  category: "nonprofit",
  // The code from Google Search Console. Nothing is added while it is empty.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export const viewport = { themeColor: "#ffffff" };

// Runs before the first paint. "js" lets scroll animations start hidden and is
// removed after 4 seconds if the page's scripts never started, so nothing can
// stay hidden. "show-loader" plays the opening animation once per visit.
const startUp = `(function(){var c=document.documentElement.classList;c.add("js");setTimeout(function(){window.__motionReady||c.remove("js")},4000);try{if(!sessionStorage.getItem("jsf-opened")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){c.add("show-loader");sessionStorage.setItem("jsf-opened","1")}}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={mukta.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: startUp }} />
        <JsonLd data={siteSchema} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteLoader />
        <Navbar />
        {children}
        <Footer />
        <PhoneBar />
      </body>
    </html>
  );
}
