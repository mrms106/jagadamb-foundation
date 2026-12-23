import { ArrowRight } from "lucide-react";
import Heading from "@/components/motion/Heading";
import Button from "@/components/ui/Button";
import { contact } from "@/content/site";

export default function PartnerContact() {
  return (
    <section className="section section-cream" aria-labelledby="csr-contact-title">
      <div className="wrap">
        <Heading id="csr-contact-title" text="Have a project *in mind?*" />
        <div className="button-row" style={{ marginTop: 28 }}>
          <Button href="/contact" Icon={ArrowRight}>
            Contact us
          </Button>
          <Button href={contact.phoneHref} variant="plain">
            Call {contact.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}
