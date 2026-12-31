import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import { CASE_STUDIES } from "@/data/case-studies";
import ProjectDetailClient from "./ProjectDetailClient";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getProject({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  const title = project.title.en;
  const description = project.summary.en;
  return {
    title,
    description,
    openGraph: {
      title, description,
      url: `/projects/${project.slug}`,
      images: [project.cover ?? "/me.jpg"],
    },
  };
}

export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  return <ProjectDetailClient slug={project.slug} story={CASE_STUDIES[project.slug]} />;
}
