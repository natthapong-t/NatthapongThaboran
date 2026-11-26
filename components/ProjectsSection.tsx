"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedProjects, UI_TRANSLATIONS } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";

export function getStatusBadgeTone(badge: string) {
  if (
    badge === "CAB Approved" ||
    badge === "Live Demo" ||
    badge === "ผ่าน CAB แล้ว" ||
    badge === "ตัวอย่างระบบ"
  ) {
    return {
      container: "bg-amber-50 border-amber-200 text-amber-700",
      dot: "bg-amber-500",
    };
  }
  if (
    badge === "Design Challenge" ||
    badge === "Design Concept" ||
    badge === "โจทย์ออกแบบ UX/UI" ||
    badge === "งานออกแบบคอนเซปต์"
  ) {
    return {
      container: "bg-zinc-100 border-zinc-200 text-zinc-700",
      dot: "bg-zinc-500",
    };
  }
  return {
    container: "bg-primary/10 border-primary/20 text-primary",
    dot: "bg-primary",
  };
}

export default function ProjectsSection() {
  const { language } = useLanguage();
  const projects = getLocalizedProjects(language).filter((p) => p.featured);
  const t = UI_TRANSLATIONS[language];

  return (
    <section id="projects">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 px-2 flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 mb-1 tracking-tight">
            {t.projects.title}
          </h2>
          <p className="text-zinc-500 text-sm mt-1">
            {t.projects.subtitle}{" "}
            <span className="font-bold">
              <Link
                href="/projects"
                className="text-primary hover:underline ml-1"
              >
                {t.projects.seeAll}
              </Link>
            </span>
          </p>
        </div>
      </div>

      {/* 2x2 Grid of Featured Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, idx) => {
          const badge =
            project.statusBadge || (language === "th" ? "ใช้งานจริง" : "Live");
          const tone = getStatusBadgeTone(badge);

          return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              onClick={() =>
                trackEvent("open_project", {
                  slug: project.slug,
                  location: "home_featured",
                })
              }
              className="bento-card rounded-2xl group relative bg-white p-6 flex flex-col h-full hover:shadow-lg transition-all duration-300"
              aria-label={`Open ${project.title}`}
            >
              {/* Framed 16:10 UI Preview */}
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-zinc-200/80 bg-zinc-50 mb-5">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  preload={idx < 2}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              {/* Title & Arrow */}
              <div className="flex items-start justify-between gap-4 mb-1.5">
                <h3 className="text-2xl font-bold text-zinc-900 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <span className="text-zinc-400 group-hover:text-primary transition-colors shrink-0 mt-1">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>

              {/* Impact Highlight */}
              {project.impact && (
                <p className="text-xs font-medium text-primary mb-2.5">
                  {project.impact}
                </p>
              )}

              {/* Concise Summary */}
              <div className="text-zinc-600 text-sm leading-relaxed mb-6 line-clamp-3">
                {project.summary}
              </div>

              {/* Bottom Status & Category pills */}
              <div className="mt-auto pt-4 border-t border-zinc-100">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border w-fit ${tone.container}`}
                  >
                    <span
                      className={`relative inline-flex rounded-full h-2 w-2 ${tone.dot}`}
                    ></span>
                    <span className="text-xs font-mono font-medium">
                      {badge}
                    </span>
                  </span>

                  <span className="text-xs px-2.5 py-1 rounded transition-colors bg-zinc-100 text-zinc-600 border border-zinc-200/60 font-mono">
                    {project.category}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* View All Projects CTA */}
      <div className="mt-6 flex justify-center">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-200 bg-white hover:border-primary/40 hover:text-primary text-sm font-semibold text-zinc-800 transition-colors shadow-2xs"
        >
          <span>{t.projects.viewAllCta}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
