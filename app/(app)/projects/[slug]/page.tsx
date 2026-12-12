import { Metadata } from "next";
import { ProjectCard } from "@/components/projects/project-card";
import { BackButton } from "@/components/shared/back-btn";
import { getPreviousAndNextProject, getProjectBySlug } from "@/utils/project";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { redirect } from "next/navigation";
import { Route } from "next";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug as string);

  if (!project) {
    return {
      title: "Project Not Found"
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [
        {
          url: project.thumbnail,
          alt: project.title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.thumbnail]
    }
  };
}

export default async function Page(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug as string);

  if (!project) {
    redirect("/projects");
  }

  const { previousProject, nextProject } = getPreviousAndNextProject(
    slug as string
  );
  return (
    <Container className="border-edge border-x pt-16 pb-4">
      <div className="px-4 py-0 pt-4">
        <BackButton />
      </div>
      <ProjectCard project={project} details={true} />
      <div className="mt-5 flex justify-between px-4">
        {previousProject && (
          <Button
            variant="outline"
            nativeButton={false}
            title={previousProject.title}
            render={
              <Link href={`/projects/${previousProject.slug}` as Route} />
            }>
            <div className="flex items-center gap-1">
              <ChevronLeft className="size-4" /> Previous Project
            </div>
          </Button>
        )}
        {nextProject && (
          <Button
            variant="outline"
            title={nextProject.title}
            nativeButton={false}
            render={<Link href={`/projects/${nextProject.slug}` as Route} />}>
            <div className="flex items-center gap-1">
              Next Project <ChevronRight className="size-4" />
            </div>
          </Button>
        )}
      </div>
    </Container>
  );
}
