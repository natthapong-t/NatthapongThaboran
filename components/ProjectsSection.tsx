"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECTS } from "@/data/projects";
import { categories, labels, statuses } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";
import type { Category, Project } from "@/lib/types";
import { BackLink } from "./PortfolioLinks";
import FilterBar from "./FilterBar";
import TrackerCover from "./TrackerCover";

export function ProjectMeta({ project }: { project: Project }) {
  const { language } = useLanguage();
  return (
    <p className="project-meta">
      {categories[project.category][language]} <span aria-hidden="true">/</span> {statuses[project.status][language]}
    </p>
  );
}

export function ProjectCard({ project, location, first = false }: {
  project: Project;
  location: "home_featured" | "projects_page" | "experience";
  first?: boolean;
}) {
  const { language } = useLanguage();
  const ProjectHeading = location === "projects_page" ? "h2" : "h3";

  return (
    <Link className="project-card" href={`/projects/${project.slug}`}
      onClick={() => trackEvent("open_project", { slug: project.slug, location })}>
      <div className="cover">
        {project.cover ? (
          <Image
            src={project.cover} width={960} height={540} alt=""
            sizes="(max-width: 700px) 100vw, (max-width: 1200px) 48vw, 550px"
            loading={first ? "eager" : "lazy"}
          />
        ) : <TrackerCover />}
      </div>
      <div className="project-title">
        <ProjectHeading>{project.title[language]}</ProjectHeading>
        <ArrowUpRight size={21} strokeWidth={1.8} aria-hidden="true" />
      </div>
      <ProjectMeta project={project} />
      <p className="summary">{project.summary[language]}</p>
    </Link>
  );
}

export default function ProjectsSection({ archive = false }: { archive?: boolean }) {
  const { language } = useLanguage();
  const th = language === "th";
  const [category, setCategory] = useState<Category | "all">("all");
  const projects = PROJECTS.filter((item) =>
    archive ? (category === "all" || item.category === category) : item.featured
  );

  return (
    <section id="projects" className={archive ? "container-page inner-page" : "home-section"} aria-labelledby="projects-title">
      {archive ? (
        <>
          <BackLink href="/#projects">{labels.home[language]}</BackLink>
          <h1 id="projects-title">{labels.allProjects[language]}</h1>
          <FilterBar<Category> label={th ? "กรองตามประเภทผลงาน" : "Filter projects by category"}
            options={categories} value={category} onChange={setCategory} count={projects.length} />
        </>
      ) : (
        <div className="section-heading">
          <h2 id="projects-title">{labels.selected[language]}</h2>
          <Link className="text-link" href="/projects">
            {th ? `ดูผลงานทั้งหมด ${PROJECTS.length} ชิ้น` : `View all ${PROJECTS.length} projects`}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      )}
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} first={index < 2}
            location={archive ? "projects_page" : "home_featured"} />
        ))}
      </div>
    </section>
  );
}
