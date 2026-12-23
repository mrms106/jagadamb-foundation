import MessagePage from "@/components/ui/MessagePage";

export const metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <MessagePage
      title="We could not find *this page.*"
      buttons={[
        { label: "Go to homepage", href: "/" },
        { label: "See our projects", href: "/projects" },
      ]}
    >
      The link may be old or typed wrongly. Try one of these instead.
    </MessagePage>
  );
}
