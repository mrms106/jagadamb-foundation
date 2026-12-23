import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ImpactNumbers from "@/components/ui/ImpactNumbers";
import JoinMovement from "@/components/home/join/JoinMovement";
import { pageMetadata } from "@/lib/seo";
import { areas } from "@/lib/site";
import muralPhoto from "@/assets/photos/school-mural.jpg";
import communityPhoto from "@/assets/photos/community.jpg";
import "./about.css";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Jagdamb Social Foundation is inspired by the vision of Hon. MP Dr. Amol Kolhe and works for an educated, healthy, self-reliant and environmentally conscious society.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHero
        name="About Us"
        path="/about"
        eyebrow="About us"
        title="Social change begins with"
        accent="Seva."
        lead="Seva, compassion and collective responsibility are at the root of everything Jagdamb Social Foundation does."
        image={muralPhoto}
        alt="Painted entrance of a Zilla Parishad primary school at Nimgaon Khandoba"
      />

      <section className="page-section" aria-labelledby="story-title">
        <div className="page-wrap about-story">
          <Reveal>
            <h2 id="story-title" className="page-title">
              Why we <em>exist</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="page-text">
              Jagdamb Social Foundation was established with a vision inspired
              by Hon. MP Dr. Amol Kolhe, rooted in the belief that meaningful
              social change begins with Seva, compassion and collective
              responsibility.
            </p>
            <p className="page-text">
              Guided by this vision, the Foundation works towards building an
              educated, healthy, self-reliant and environmentally conscious
              society. Our initiatives span education and school
              transformation, healthcare, women empowerment through Self-Help
              Groups, skill development, environmental conservation and
              humanitarian assistance.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="about-belief" aria-label="Our belief">
        <Reveal className="page-wrap">
          <p>
            Social transformation is not achieved through isolated acts of
            charity, but through <em>consistent efforts</em> that empower people
            and strengthen communities.
          </p>
        </Reveal>
      </section>

      <section
        className="page-section page-section-white"
        aria-labelledby="inspiration-title"
      >
        <div className="page-wrap page-split">
          <Reveal className="page-photo">
            <Image
              src={communityPhoto}
              alt="Dr. Amol Kolhe listening to people in a crowded room"
              fill
              sizes="(max-width: 900px) 90vw, 45vw"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="page-eyebrow">Our inspiration</p>
            <h2 id="inspiration-title" className="page-title">
              Hon. MP <em>Dr. Amol Kolhe</em>
            </h2>
            <p className="page-text about-inspiration">
              Seva is not just an intention; it is the willingness to step
              forward, engage with people and work towards lasting change.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="page-section" aria-labelledby="areas-title">
        <div className="page-wrap">
          <Reveal className="page-heading">
            <h2 id="areas-title" className="page-title">
              Six areas, <em>one purpose</em>
            </h2>
          </Reveal>
          <div className="area-list">
            {areas.map((area) => (
              <Reveal key={area.id}>
                <Link href={`/projects#${area.id}`} className="area-row">
                  <h3>{area.title}</h3>
                  <div>
                    <strong>{area.tagline}</strong>
                    <p>{area.description}</p>
                  </div>
                  <ArrowUpRight size={26} aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="impact"
        className="page-section page-section-white"
        aria-labelledby="impact-title"
      >
        <div className="page-wrap">
          <Reveal className="page-heading">
            <h2 id="impact-title" className="page-title">
              Our impact <em>so far</em>
            </h2>
          </Reveal>
          <ImpactNumbers />
        </div>
      </section>

      <JoinMovement />
    </main>
  );
}
