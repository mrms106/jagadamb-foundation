import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import JoinMovement from "@/components/home/join/JoinMovement";
import { pageMetadata } from "@/lib/seo";
import { projects } from "./projects";
import "./projects.css";

export const metadata = pageMetadata({
  title: "Our Projects",
  description:
    "See the work of Jagdamb Social Foundation: school transformation, plantation, lake rejuvenation, ambulance support, skill training, Self-Help Groups and relief.",
  path: "/projects",
});

const hero = projects[0].comparisons[0].after;

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <PageHero
        name="Projects"
        path="/projects"
        eyebrow="Our projects"
        title="Work you can"
        accent="see."
        lead="Repaired schools, restored water bodies, new saplings and skills training. These photos are from our own work."
        image={hero.image}
        alt={hero.alt}
      />

      <nav className="project-nav" aria-label="Project areas">
        <ul className="page-wrap">
          {projects.map((project) => (
            <li key={project.id}>
              <a href={`#${project.id}`}>{project.title}</a>
            </li>
          ))}
        </ul>
      </nav>

      {projects.map((project) => (
        <ProjectSection key={project.id} project={project} />
      ))}

      <JoinMovement />
    </main>
  );
}

function ProjectSection({ project }) {
  const { id, title, tagline, description, stats, comparisons, photos } = project;

  return (
    <section id={id} className="project" aria-labelledby={`${id}-title`}>
      <div className="page-wrap">
        <Reveal className="project-head">
          <div>
            <h2 id={`${id}-title`} className="page-title">
              {title}
            </h2>
            <p className="project-tagline">{tagline}</p>
          </div>
          <div>
            <p className="page-text">{description}</p>
            {stats.length > 0 && (
              <dl className="project-stats">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>
                      <CountUp value={stat.value} />+
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </Reveal>

        {comparisons?.map((pair) => (
          <Reveal key={pair.title} className="compare">
            <h3>{pair.title}</h3>
            <div className="compare-photos">
              <ProjectPhoto {...pair.before} label="Before" />
              <ProjectPhoto {...pair.after} label="After" />
            </div>
          </Reveal>
        ))}

        {photos && (
          <div className="project-photos">
            {photos.map((photo, index) => (
              <Reveal key={photo.caption} delay={index * 90}>
                <ProjectPhoto {...photo} />
              </Reveal>
            ))}
          </div>
        )}

        {!photos && !comparisons && (
          <Reveal className="project-empty">
            <p>Would you like to support this work or be part of it?</p>
            <Link href="/contact" className="page-btn">
              Talk to us
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function ProjectPhoto({ image, alt, caption, label }) {
  return (
    <figure className="project-photo">
      <div className="page-photo">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 700px) 90vw, (max-width: 1240px) 45vw, 600px"
        />
        {label && (
          <span className={`compare-label compare-label-${label.toLowerCase()}`}>
            {label}
          </span>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
