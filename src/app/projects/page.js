import JoinMovement from "@/components/home/join/JoinMovement";
import PageMain from "@/components/layout/PageMain";
import ProjectNav from "@/components/projects/ProjectNav";
import ProjectSection from "@/components/projects/ProjectSection";
import PageHero from "@/components/ui/PageHero";
import { photos } from "@/content/photos";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Projects in Maharashtra",
  description:
    "School transformation, tree plantation, lake rejuvenation, ambulance support, skill training, Self-Help Groups and relief work, with photos from the field.",
  path: "/projects",
  preview: "projects",
  previewAlt: "A repainted school building beside the Jagdamb logo",
});

export default function ProjectsPage() {
  return (
    <PageMain>
      <PageHero
        name="Projects"
        path="/projects"
        title="Work you can *see.*"
        lead="Repaired schools, restored water bodies, new saplings and skills training. These photos are from our own work."
        photo={photos.schoolAfter}
      />
      <ProjectNav projects={projects} />
      {projects.map((project) => (
        <ProjectSection key={project.id} project={project} />
      ))}
      <JoinMovement />
    </PageMain>
  );
}
