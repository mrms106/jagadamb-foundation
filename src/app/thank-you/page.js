import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contact } from "@/lib/site";
import "@/components/ui/pages.css";
import "./thank-you.css";

export const metadata = {
  title: "Thank You",
  robots: { index: false, follow: true },
};

// The forms open this page only after Web3Forms confirms the message.
export default function ThankYouPage() {
  return (
    <main id="main-content" className="message-page">
      <div className="page-wrap">
        <svg className="thank-mark" viewBox="0 0 120 120" aria-hidden="true">
          <circle className="thank-sun" cx="60" cy="60" r="52" />
          <path className="thank-tick" d="M37 62l16 16 31-35" />
        </svg>
        <h1 className="page-title">
          Thank you for <em>reaching out.</em>
        </h1>
        <p className="page-text">
          We have received your details. If it is urgent, call{" "}
          <a href={contact.phoneHref}>{contact.phone}</a>.
        </p>
        <div className="page-actions">
          <Link href="/projects" className="page-btn">
            See our projects
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/" className="page-btn page-btn-plain">
            Go to homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
