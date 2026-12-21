
import Home from "@/components/home/home";

export const metadata = {
  title: "Jagadamb Foundation | Creating Brighter Futures",
  description:
    "Jagadamb Foundation works towards education, community empowerment, sustainable development, and social welfare to create brighter futures and stronger communities.",
  keywords: [
    "Jagadamb Foundation",
    "Education Foundation",
    "Community Empowerment",
    "Social Development",
    "Sustainable Development",
    "Child Education",
    "Community Welfare",
    "NGO India",
  ],
  openGraph: {
    title: "Jagadamb Foundation | Creating Brighter Futures",
    description:
      "Supporting education, empowerment, and community development for a brighter and more inclusive future.",
    type: "website",
    locale: "en_IN",
    siteName: "Jagadamb Foundation",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <Home />;
}
