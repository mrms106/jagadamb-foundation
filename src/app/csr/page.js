import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ImpactNumbers from "@/components/ui/ImpactNumbers";
import { pageMetadata } from "@/lib/seo";
import { areas, contact } from "@/lib/site";
import roboticsPhoto from "@/assets/photos/robotics.jpg";
import blockPhoto from "@/assets/photos/toilet-block.jpg";
import "./csr.css";

export const metadata = pageMetadata({
  title: "CSR Partnership",
  description:
    "Partner with Jagdamb Social Foundation on CSR projects in education, healthcare, environment, skill development and women empowerment in Maharashtra.",
  path: "/csr",
});

const steps = [
  {
    title: "Tell us your focus",
    text: "Share the cause, place and budget you have in mind.",
  },
  {
    title: "Choose the work together",
    text: "We match your focus with a need in one of our six areas.",
  },
  {
    title: "Agree the plan first",
    text: "Scope, timeline and reporting are settled before work begins.",
  },
];

const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
  "CSR partnership"
)}`;

export default function CsrPage() {
  return (
    <main id="main-content">
      <PageHero
        name="CSR"
        path="/csr"
        eyebrow="CSR partnership"
        title="Turn your CSR into"
        accent="lasting change."
        lead="Work with Jagdamb Social Foundation on schools, water, health, skills and livelihoods in Maharashtra."
        image={roboticsPhoto}
        alt="Young men and women gathered around a robotic arm in training"
      >
        <Link href="/contact" className="page-btn">
          Start a conversation
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <a href={mailto} className="page-btn page-btn-plain">
          <Mail size={18} aria-hidden="true" />
          Email us
        </a>
      </PageHero>

      <section className="page-section" aria-labelledby="csr-areas">
        <div className="page-wrap">
          <Reveal className="page-heading">
            <h2 id="csr-areas" className="page-title">
              Where you can <em>partner</em>
            </h2>
          </Reveal>
          <div className="csr-areas">
            {areas.map((area, index) => (
              <Reveal key={area.id} delay={(index % 3) * 80}>
                <Link href={`/projects#${area.id}`} className="csr-area">
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <span>
                    See the work <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="page-section page-section-white"
        aria-labelledby="csr-steps"
      >
        <div className="page-wrap page-split">
          <Reveal className="page-photo csr-photo">
            <Image
              src={blockPhoto}
              alt="Yellow school toilet block with washing taps outside"
              fill
              sizes="(max-width: 900px) 90vw, 45vw"
            />
          </Reveal>
          <div>
            <Reveal>
              <h2 id="csr-steps" className="page-title">
                How we can <em>begin</em>
              </h2>
            </Reveal>
            <ol className="csr-steps">
              {steps.map((step, index) => (
                <Reveal as="li" key={step.title} delay={index * 110}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="csr-impact">
        <div className="page-wrap">
          <Reveal className="page-heading">
            <h2 id="csr-impact" className="page-title">
              What the work has <em>reached</em>
            </h2>
          </Reveal>
          <ImpactNumbers />
        </div>
      </section>

      <section className="csr-cta">
        <Reveal className="page-wrap">
          <h2 className="page-title">
            Have a project <em>in mind?</em>
          </h2>
          <div className="page-actions">
            <Link href="/contact" className="page-btn">
              Contact us
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={contact.phoneHref} className="page-btn page-btn-plain">
              Call {contact.phone}
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
