import Link from "next/link";
import "@/components/ui/pages.css";
import "./thank-you/thank-you.css";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <main id="main-content" className="message-page">
      <div className="page-wrap">
        <h1 className="page-title">
          We could not find <em>this page.</em>
        </h1>
        <p className="page-text">
          The link may be old or typed wrongly. Try one of these instead.
        </p>
        <div className="page-actions">
          <Link href="/" className="page-btn">
            Go to homepage
          </Link>
          <Link href="/projects" className="page-btn page-btn-plain">
            See our projects
          </Link>
        </div>
      </div>
    </main>
  );
}
