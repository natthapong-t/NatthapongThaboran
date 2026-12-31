"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { EXPERIENCES } from "@/data/experiences";
import { PROJECTS } from "@/data/projects";
import { jobTypes, labels } from "@/data/translations";
import { AdjacentLinks, BackLink } from "@/components/PortfolioLinks";
import { ProjectCard } from "@/components/ProjectsSection";

export default function ExperienceDetailClient({ slug }: { slug: string }) {
  const { language } = useLanguage();
  const index = EXPERIENCES.findIndex((job) => job.slug === slug);
  const job = EXPERIENCES[index];
  const projects = PROJECTS.filter((project) => job.projects.includes(project.slug));

  function adjacent(offset: number) {
    const entry = EXPERIENCES[(index + offset + EXPERIENCES.length) % EXPERIENCES.length];
    return { title: entry.company, href: `/experiences/${entry.slug}` };
  }

  return (
    <article className="container-page inner-page article">
      <BackLink href="/experiences">{labels.allExperience[language]}</BackLink>
      <header className="job-header">
        <Image src={job.logo} alt="" width={80} height={80} className="company-logo" />
        <div>
          <h1>{job.company}</h1>
          <p>{job.role[language]}</p>
        </div>
      </header>
      <p className="job-facts">
        <span>{job.period[language]}</span>
        <span>{jobTypes[job.type][language]}</span>
        <span>{job.location[language]}</span>
      </p>
      <section className="job-story">
        <h2>{labels.work[language]}</h2>
        {job.work.map((item) => <p key={item.en}>{item[language]}</p>)}
      </section>
      <div className="tool-list">
        <h2>{labels.tools[language]}</h2>
        <p>{job.tools.join(", ")}</p>
      </div>
      <section className="related">
        <h2>{language === "th" ? "ผลงานที่เกี่ยวข้อง" : "Related projects"}</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} location="experience" />
          ))}
        </div>
      </section>
      <AdjacentLinks previous={adjacent(-1)} next={adjacent(1)} />
    </article>
  );
}
