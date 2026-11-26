"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  AlertCircle,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getStatusBadgeTone } from "@/components/ProjectsSection";
import { useLanguage } from "@/context/LanguageContext";
import {
  getLocalizedProject,
  getLocalizedProjects,
  UI_TRANSLATIONS,
} from "@/data/translations";
import { trackEvent } from "@/lib/analytics";

const TECH_ICONS: Record<string, string> = {
  "Next.js": "https://skillicons.dev/icons?theme=light&i=nextjs",
  "TypeScript": "https://skillicons.dev/icons?theme=light&i=typescript",
  "React": "https://skillicons.dev/icons?theme=light&i=react",
  "Mantine": "https://svgl.app/library/mantine.svg",
  "Figma": "https://skillicons.dev/icons?theme=light&i=figma",
  "Vercel": "https://skillicons.dev/icons?theme=light&i=vercel",
  "Flutter": "https://skillicons.dev/icons?theme=light&i=flutter",
  "Dart": "https://skillicons.dev/icons?theme=light&i=dart",
  "C#": "https://skillicons.dev/icons?theme=light&i=cs",
  ".NET Core": "https://skillicons.dev/icons?theme=light&i=dotnet",
  "GitLab CI/CD": "https://skillicons.dev/icons?theme=light&i=gitlab",
  "Docker": "https://skillicons.dev/icons?theme=light&i=docker",
  "Harbor": "https://cdn.simpleicons.org/harbor",
  "Web Design": "/globe.svg",
  "SQL Server": "/sql-server.svg",
  "MinIO": "https://cdn.simpleicons.org/minio",
  "Tailwind CSS": "https://skillicons.dev/icons?theme=light&i=tailwind",
  "SAP HR Sync": "https://cdn.simpleicons.org/sap",
  "iAuthenX SSO": "https://cdn.simpleicons.org/openid/F78C40",
  "PDPA": "/browser.svg",
};

export default function ProjectDetailClient({ slug }: { slug: string }) {
  const { language } = useLanguage();
  const project = getLocalizedProject(slug, language);
  const allProjects = getLocalizedProjects(language);
  const t = UI_TRANSLATIONS[language];
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null
  );

  const gallery = project?.gallery ?? [];

  useEffect(() => {
    if (selectedImageIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImageIndex(null);
      } else if (e.key === "ArrowRight" && gallery.length > 1) {
        setSelectedImageIndex((prev) =>
          prev === null ? null : (prev + 1) % gallery.length
        );
      } else if (e.key === "ArrowLeft" && gallery.length > 1) {
        setSelectedImageIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex, gallery.length]);

  if (!project) {
    notFound();
  }

  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbfb]">
      <Navbar />

      <main className="grow pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10 md:space-y-12">
        {/* Top Back Link */}
        <div className="flex px-1 justify-start">
          <Link
            href="/projects"
            className="text-xs font-mono font-medium text-zinc-500 hover:text-primary transition-colors flex items-center gap-1.5 py-1 px-2.5 rounded-lg hover:bg-zinc-100"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.projectDetail.backToProjects}</span>
          </Link>
        </div>

        {/* 1. Overview Grid (Left: Intro, Right: Metadata & Actions) */}
        <section
          id="overview"
          className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min"
        >
          <div className="col-span-1 md:col-span-8 space-y-6">
            <div className="flex flex-col p-2 md:p-4 flex-1">
              <div className="h-16 w-auto mb-4">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={160}
                  height={100}
                  preload
                  className="h-16 w-auto object-contain rounded-md"
                />
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-900 leading-[1.05] flex items-baseline flex-wrap gap-3">
                <span>{project.title}</span>
                {project.statusBadge && (() => {
                  const tone = getStatusBadgeTone(project.statusBadge);
                  return (
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border backdrop-blur-md w-fit text-xs font-mono font-medium align-middle ${tone.container}`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${tone.dot}`}
                      ></span>
                      <span>{project.statusBadge}</span>
                    </span>
                  );
                })()}
              </h1>

              <p className="mt-6 text-zinc-600 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
                {project.description}
              </p>
            </div>
          </div>

          {/* Right Metadata Card */}
          <div className="col-span-1 md:col-span-4 space-y-6">
            <div className="bento-card h-full w-full rounded-2xl p-7 flex flex-col justify-between gap-6 relative overflow-hidden bg-white">
              <div className="space-y-4 relative z-10">
                <div>
                  <p className="text-xs text-zinc-400 uppercase tracking-widest font-mono font-semibold mb-1">
                    {language === "th" ? "หมวดหมู่" : "Category"}
                  </p>
                  <p className="font-mono text-base text-zinc-900 font-semibold">
                    {project.category}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-zinc-400 uppercase tracking-widest font-mono font-semibold mb-1">
                    {t.projectDetail.role}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.role.map((r) => (
                      <span
                        key={r}
                        className="text-xs px-2.5 py-1 rounded-md bg-zinc-50 border border-zinc-200 text-zinc-700"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {project.ownership && (
                  <div>
                    <p className="text-xs text-zinc-400 uppercase tracking-widest font-mono font-semibold mb-1">
                      {t.projectDetail.ownership}
                    </p>
                    <p className="text-xs text-zinc-700 leading-relaxed font-medium">
                      {project.ownership}
                    </p>
                  </div>
                )}

                {project.impact && (
                  <div>
                    <p className="text-xs text-zinc-400 uppercase tracking-widest font-mono font-semibold mb-1">
                      {t.projectDetail.impact}
                    </p>
                    <p className="text-xs text-primary leading-relaxed font-semibold">
                      {project.impact}
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-xs text-zinc-400 uppercase tracking-widest font-mono font-semibold mb-1">
                    {language === "th" ? "แพลตฟอร์ม" : "Platform"}
                  </p>
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-zinc-100 text-zinc-700">
                    {project.type}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              {project.links.length > 0 && (
                <div className="w-full mt-auto pt-6 space-y-2 border-t border-zinc-100">
                  {project.links.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("open_external_project_link", {
                          slug: project.slug,
                          link_name: link.name,
                        })
                      }
                      className="inline-flex items-center justify-between w-full py-2.5 px-3 rounded-xl bg-zinc-50 hover:bg-primary/10 border border-zinc-200 hover:border-primary/30 text-zinc-800 hover:text-primary transition-all text-xs font-semibold group cursor-pointer"
                    >
                      <span>{link.name}</span>
                      <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform text-primary" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Demo Notice if applicable */}
        {project.isDemo && project.demoNote && (
          <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3.5">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
              <strong className="font-semibold">{t.projectDetail.notice}</strong>{" "}
              {project.demoNote}
            </p>
          </div>
        )}

        {/* 2. Tech Stack Bento Card */}
        <div className="bento-card rounded-2xl p-8 md:p-10 bg-white">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3 space-y-2">
              <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary" />
                <span>{t.projectDetail.techStack}</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed font-normal">
                {t.projectDetail.techStackDesc}
              </p>
            </div>

            <div className="md:w-2/3 flex flex-wrap gap-2.5 items-center">
              {project.tags.map((tag) => {
                const icon = TECH_ICONS[tag];
                return (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-sm font-medium text-zinc-700 flex items-center gap-2"
                  >
                    {icon && (
                      <Image
                        src={icon}
                        alt={tag}
                        width={16}
                        height={16}
                        unoptimized
                        className="w-4 h-4 object-contain shrink-0"
                      />
                    )}
                    <span>{tag}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Deep Dive: Problem, Solution, Process, Outcome */}
        {(project.problem || project.solution || project.process || project.outcome) && (
          <section className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.problem && (
                <div className="bento-card rounded-2xl p-8 bg-white space-y-3">
                  <h3 className="text-lg font-bold text-zinc-900">
                    {t.projectDetail.problemTitle}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed font-light">
                    {project.problem}
                  </p>
                </div>
              )}

              {project.solution && project.solution.length > 0 && (
                <div className="bento-card rounded-2xl p-8 bg-white space-y-3">
                  <h3 className="text-lg font-bold text-zinc-900">
                    {t.projectDetail.solutionTitle}
                  </h3>
                  <ul className="space-y-2">
                    {project.solution.map((item, i) => (
                      <li key={i} className="text-sm text-zinc-600 flex items-start gap-2">
                        <span className="text-primary font-bold shrink-0 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.process && project.process.length > 0 && (
                <div className="bento-card rounded-2xl p-8 bg-white space-y-3">
                  <h3 className="text-lg font-bold text-zinc-900">
                    {t.projectDetail.processTitle}
                  </h3>
                  <ul className="space-y-2">
                    {project.process.map((item, i) => (
                      <li key={i} className="text-sm text-zinc-600 flex items-start gap-2">
                        <span className="text-primary font-bold shrink-0 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.outcome && project.outcome.length > 0 && (
                <div className="bento-card rounded-2xl p-8 bg-white space-y-3">
                  <h3 className="text-lg font-bold text-zinc-900">
                    {t.projectDetail.outcomeTitle}
                  </h3>
                  <ul className="space-y-2">
                    {project.outcome.map((item, i) => (
                      <li key={i} className="text-sm text-zinc-600 flex items-start gap-2">
                        <span className="text-primary font-bold shrink-0 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 4. Project Visuals / Gallery */}
        {gallery.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-xl font-bold text-zinc-900">
                {t.projectDetail.visualsTitle}
              </h3>
              <span className="text-xs font-mono text-zinc-500 flex items-center gap-1.5">
                <ZoomIn className="w-3.5 h-3.5 text-primary" />
                <span>{t.projectDetail.zoomHint}</span>
              </span>
            </div>

            {project.galleryLayout === "vertical" ? (
              <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-2xs flex flex-col">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImageIndex(i)}
                    className="group relative w-full text-left cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary/40 block"
                    aria-label={`${project.title} visual ${i + 1}`}
                  >
                    <Image
                      src={img}
                      alt={`${project.title} slice ${i + 1}`}
                      width={1600}
                      height={900}
                      sizes="(max-width: 1024px) 100vw, 896px"
                      className="w-full h-auto block"
                    />
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-zinc-900/75 text-white text-[11px] font-mono opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1">
                      <ZoomIn className="w-3 h-3" />
                      <span>{`${i + 1} / ${gallery.length}`}</span>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImageIndex(i)}
                    className="bento-card rounded-2xl overflow-hidden bg-white border border-zinc-200 shadow-2xs group relative text-left cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-primary/40"
                    aria-label={`${project.title} visual ${i + 1}`}
                  >
                    <Image
                      src={img}
                      alt={`${project.title} slice ${i + 1}`}
                      width={1600}
                      height={900}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-zinc-900/75 text-white text-[11px] font-mono opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1">
                      <ZoomIn className="w-3 h-3" />
                      <span>{`${i + 1} / ${gallery.length}`}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 5. Previous / Next Project Navigation */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="bento-card p-6 rounded-2xl group flex items-center justify-between bg-white hover:bg-zinc-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-700 group-hover:bg-primary group-hover:text-white transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-zinc-400 uppercase tracking-wider font-mono">
                  {t.projectDetail.prevProject}
                </p>
                <p className="font-bold text-zinc-900 group-hover:text-primary transition-colors">
                  {prevProject.title}
                </p>
              </div>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="bento-card p-6 rounded-2xl group flex items-center justify-between bg-white hover:bg-zinc-50 transition-colors"
          >
            <div className="flex items-center gap-4 text-right ml-auto flex-row-reverse">
              <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-700 group-hover:bg-primary group-hover:text-white transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-zinc-400 uppercase tracking-wider font-mono">
                  {t.projectDetail.nextProject}
                </p>
                <p className="font-bold text-zinc-900 group-hover:text-primary transition-colors">
                  {nextProject.title}
                </p>
              </div>
            </div>
          </Link>
        </section>
      </main>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && gallery[selectedImageIndex] && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedImageIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} gallery preview`}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white mb-3 px-1">
              <span className="text-xs font-mono text-zinc-300">
                {project.title} • {selectedImageIndex + 1} / {gallery.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedImageIndex(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer"
                aria-label={t.projectDetail.closeLightbox}
              >
                <X className="w-4 h-4" />
                <span>{t.projectDetail.closeLightbox}</span>
              </button>
            </div>

            <div className="relative w-full max-h-[82vh] overflow-auto rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center">
              <Image
                src={gallery[selectedImageIndex]}
                alt={`${project.title} full view ${selectedImageIndex + 1}`}
                width={1600}
                height={900}
                sizes="95vw"
                className="max-w-full max-h-[82vh] w-auto h-auto object-contain mx-auto"
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-3 mt-4">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIndex(
                      (selectedImageIndex - 1 + gallery.length) % gallery.length
                    )
                  }
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous visual"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIndex(
                      (selectedImageIndex + 1) % gallery.length
                    )
                  }
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next visual"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
