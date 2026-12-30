import { ArrowRight, Mail } from "lucide-react";
import PartnerAreas from "@/components/csr/PartnerAreas";
import PartnerContact from "@/components/csr/PartnerContact";
import PartnerProof from "@/components/csr/PartnerProof";
import PartnerSteps from "@/components/csr/PartnerSteps";
import PageMain from "@/components/layout/PageMain";
import Button from "@/components/ui/Button";
import ImpactNumbers from "@/components/ui/ImpactNumbers";
import PageHero from "@/components/ui/PageHero";
import SectionIntro from "@/components/ui/SectionIntro";
import { photos } from "@/content/photos";
import { contact } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CSR Partnership",
  description:
    "CSR projects for companies in Maharashtra: education, healthcare, environment, skill development and women empowerment. See how to plan a project with us.",
  path: "/csr",
  preview: "csr",
  previewAlt: "Students around a robotic arm in training beside the Jagdamb logo",
});

export default function CsrPage() {
  return (
    <PageMain>
      <PageHero
        name="CSR"
        path="/csr"
        title="Turn your CSR into *lasting change.*"
        lead="Work with Jagdamb Social Foundation on schools, water, health, skills and livelihoods in Maharashtra."
        photo={photos.robotics}
      >
        <Button href="/contact" Icon={ArrowRight}>
          Start a conversation
        </Button>
        <Button
          href={`mailto:${contact.email}?subject=CSR%20partnership`}
          variant="plain"
          Icon={Mail}
        >
          Email us
        </Button>
      </PageHero>
      <PartnerAreas />
      <PartnerProof />
      <PartnerSteps />
      <section className="section" aria-labelledby="csr-impact-title">
        <div className="wrap">
          <SectionIntro id="csr-impact-title" title="What the work has *reached*" />
          <ImpactNumbers />
        </div>
      </section>
      <PartnerContact />
    </PageMain>
  );
}
