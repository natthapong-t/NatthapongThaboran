"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TESTIMONIALS } from "@/data/portfolio-data";
import { PROJECTS, type ProjectSlug } from "@/data/projects";
import { labels } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";
import { copy, type CaseStudy } from "@/lib/types";
import { ProjectMeta } from "@/components/ProjectsSection";
import { AdjacentLinks, BackLink } from "@/components/PortfolioLinks";
import { ProjectGallery, ImageViewer } from "@/components/ProjectGallery";
import PreorderDemo from "@/components/PreorderDemo";
import { Review } from "@/components/TestimonialsSection";

const phases = [
  { name: copy("Flutter app", "แอป Flutter"), state: copy("In use", "เปิดใช้งานแล้ว") },
  { name: copy(".NET Core services", "บริการ .NET Core"), state: copy("Tested with the app", "ทดสอบกับแอปแล้ว") },
  { name: copy("Backend switch", "สลับระบบหลังบ้าน"), state: copy("Planning", "อยู่ระหว่างวางแผน") },
];

function Rollout() {
  const { language } = useLanguage();
  return (
    <ol className="rollout">
      {phases.map((phase) => (
        <li key={phase.name.en}>
          <strong>{phase.name[language]}</strong>
          <span>{phase.state[language]}</span>
        </li>
      ))}
    </ol>
  );
}

export default function ProjectDetailClient({ slug, story }: { slug: ProjectSlug; story: CaseStudy }) {
  const { language } = useLanguage();
  const [visibleIndex, setVisibleIndex] = useState<number | null>(null);
  const index = PROJECTS.findIndex((item) => item.slug === slug);
  const project = PROJECTS[index];
  const images = story.sections.flatMap((section) => section.images ?? []);
  const review = TESTIMONIALS.find((item) => item.projectSlug === slug);

  function adjacent(offset: number) {
    const item = PROJECTS[(index + offset + PROJECTS.length) % PROJECTS.length];
    return { title: item.title[language], href: `/projects/${item.slug}` };
  }

  return (
    <article className="container-page inner-page article">
      <BackLink href="/projects">{labels.allProjects[language]}</BackLink>
      <header className="case-header">
        <div>
          <ProjectMeta project={project} />
          <h1>{project.title[language]}</h1>
          <p className="case-lead">{story.lead[language]}</p>
        </div>
        <div className="case-role">
          <h2>{labels.work[language]}</h2>
          <p>{story.role[language]}</p>
          {story.links && (
            <div className="case-links">
              {story.links.map(({ label, href }) => (
                <a className="text-link" key={href} href={href} rel="noopener noreferrer" target="_blank"
                  onClick={() => trackEvent("open_external_project_link", { slug, link_name: label.en })}>
                  {label[language]} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
        {story.note && <p className="case-note">{story.note[language]}</p>}
      </header>

      {story.sections.map((section) => (
        <section className="story" key={section.heading.en}>
          <h2>{section.heading[language]}</h2>
          <p>{section.body[language]}</p>
          {section.images && (
            <ProjectGallery images={section.images} layout={section.layout}
              onOpen={(image) => setVisibleIndex(images.indexOf(image))} />
          )}
          {section.extra === "rollout" && <Rollout />}
          {section.extra === "tracker" && <PreorderDemo />}
          {section.extra === "review" && review && <Review review={review} />}
        </section>
      ))}

      <div className="tool-list">
        <h2>{labels.tools[language]}</h2>
        <p>{story.tools.join(", ")}</p>
      </div>
      <AdjacentLinks previous={adjacent(-1)} next={adjacent(1)} />
      {visibleIndex !== null && (
        <ImageViewer images={images} initialIndex={visibleIndex} onDismiss={() => setVisibleIndex(null)} />
      )}
    </article>
  );
}
