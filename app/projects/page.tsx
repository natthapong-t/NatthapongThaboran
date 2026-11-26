"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getStatusBadgeTone } from "@/components/ProjectsSection";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECTS } from "@/data/portfolio-data";
import { getLocalizedProjects, UI_TRANSLATIONS } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const { language } = useLanguage();
  const projects = getLocalizedProjects(language);
  const t = UI_TRANSLATIONS[language];

  const categories = [
    { key: "All", label: t.projects.filterAll },
    { key: "Web Development", label: t.projects.filterWebDev },
    { key: "Mobile Application", label: t.projects.filterMobileApp },
    { key: "UX/UI Case Study", label: t.projects.filterUxCaseStudy },
    { key: "Web Design", label: t.projects.filterWebDesign },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => {
          const orig = PROJECTS.find((item) => item.slug === p.slug);
          return (orig ? orig.category : p.category) === activeFilter;
        });

  return (
    <div className="relative min-h-screen flex flex-col font-sans overflow-x-hidden bg-[#fbfbfb]">
      <Navbar />

      <main className="grow pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        {/* Top Back Nav */}
        <div className="flex px-1 justify-start">
          <Link
            href="/#projects"
            className="text-xs font-mono font-medium text-zinc-500 hover:text-primary transition-colors flex items-center gap-1.5 py-1 px-2.5 rounded-lg hover:bg-zinc-100"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.projects.backHome}</span>
          </Link>
        </div>

        {/* Overview Header */}
        <div className="p-2 md:p-4 space-y-2">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-zinc-900 leading-[0.95]">
            {language === "th" ? (
              <>
                ผลงาน <span className="text-primary">ทั้งหมด</span>
              </>
            ) : (
              <>
                Featured <span className="text-primary">Projects</span>
              </>
            )}
          </h1>
          <p className="text-zinc-600 text-base md:text-lg max-w-2xl font-light leading-relaxed pt-2">
            {language === "th"
              ? "รวมผลงานและระบบที่เคยพัฒนาและออกแบบ ทั้งเว็บแอปพลิเคชัน แอปพลิเคชันมือถือ ระบบองค์กร และงาน UX/UI Case Study"
              : "A complete list of projects I've worked on over the years, covering web platforms, mobile apps, UX research case studies, and design systems."}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-2 bg-white flex-wrap p-2.5 rounded-2xl border border-zinc-200/80 shadow-2xs">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveFilter(cat.key)}
              className={`text-xs px-3 py-1.5 rounded-xl transition-all duration-200 cursor-pointer font-medium ${
                activeFilter === cat.key
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/70 border border-transparent"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 2-Column Grid of Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => {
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
                    location: "projects_page",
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
      </main>

      <Footer />
    </div>
  );
}
