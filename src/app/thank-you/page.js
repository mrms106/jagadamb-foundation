import MessagePage from "@/components/ui/MessagePage";
import { contact } from "@/content/site";

export const metadata = {
  title: "Thank You",
  robots: { index: false, follow: true },
};

const mark = (
  <svg className="thank-mark" viewBox="0 0 120 120" aria-hidden="true">
    <circle className="thank-sun" cx="60" cy="60" r="52" />
    <path className="thank-tick" d="M37 62l16 16 31-35" />
  </svg>
);

// The forms open this page only after Web3Forms confirms the message.
export default function ThankYouPage() {
  return (
    <MessagePage
      title="Thank you for *reaching out.*"
      mark={mark}
      buttons={[
        { label: "See our projects", href: "/projects" },
        { label: "Go to homepage", href: "/" },
      ]}
    >
      We have received your details. If it is urgent, call{" "}
      <a href={contact.phoneHref}>{contact.phone}</a>.
    </MessagePage>
  );
}
