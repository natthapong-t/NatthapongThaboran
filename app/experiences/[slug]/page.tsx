import { notFound } from "next/navigation";
import { EXPERIENCES } from "@/data/experiences";
import ExperienceDetailClient from "./ExperienceDetailClient";

export const dynamicParams = false;

export function generateStaticParams() {
  return EXPERIENCES.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getExperience({ params }: Props) {
  const { slug } = await params;
  const job = EXPERIENCES.find((entry) => entry.slug === slug);
  if (!job) notFound();
  return job;
}

export async function generateMetadata(props: Props) {
  const job = await getExperience(props);
  const title = `${job.role.en} at ${job.company}`;
  const description = job.summary.en;
  return {
    title,
    description,
    openGraph: { title, description, url: `/experiences/${job.slug}`, images: [job.logo] },
  };
}

export default async function ExperienceDetailPage(props: Props) {
  const job = await getExperience(props);
  return <ExperienceDetailClient slug={job.slug} />;
}
