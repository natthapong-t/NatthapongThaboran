"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedExperiences, UI_TRANSLATIONS } from "@/data/translations";

export default function ExperienceSection() {
  const { language } = useLanguage();
  const experiences = getLocalizedExperiences(language);
  const t = UI_TRANSLATIONS[language];

  const getLocalizedJobType = (jobType: string) => {
    if (jobType === "Co-Op") return t.work.coOpBadge;
    if (jobType === "Freelance") {
      return language === "th" ? "ฟรีแลนซ์" : "Freelance";
    }
    return language === "th" ? "งานประจำ" : "Full-time";
  };

  return (
    <section id="work">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 px-2 flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 mb-1 tracking-tight">
            {t.work.title}
          </h2>
          <p className="text-zinc-500 text-sm mt-1">
            {t.work.subtitle}{" "}
            <span className="font-bold">
              <Link
                href="/experiences"
                className="text-primary hover:underline ml-1"
              >
                {t.work.viewAll}
              </Link>
            </span>
          </p>
        </div>
      </div>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {experiences.map((job) => (
          <Link
            key={job.slug}
            href={`/experiences/${job.slug}`}
            className="bento-card rounded-2xl p-6 sm:p-8 hover:bg-zinc-50/60 group relative bg-white h-full flex flex-col justify-between cursor-pointer overflow-hidden"
          >
            <div>
              <div className="flex justify-between items-start flex-wrap gap-2 mb-6">
                <div className="h-12 w-12 rounded-xl p-1 bg-zinc-50 border border-zinc-200 overflow-hidden shrink-0 shadow-2xs">
                  <Image
                    src={job.image}
                    alt={job.company}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md text-zinc-600 bg-zinc-100 border border-zinc-200">
                    {getLocalizedJobType(job.jobType)}
                  </span>
                  <span
                    className={`text-xs font-mono px-2.5 py-1 rounded-md shrink-0 ${
                      job.isCurrent
                        ? "bg-primary text-white font-medium"
                        : "text-zinc-500 bg-zinc-100 border border-zinc-200"
                    }`}
                  >
                    {job.isCurrent ? t.work.current : job.date}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-zinc-900 mb-1 group-hover:text-primary transition-colors flex items-start justify-between gap-2">
                <span className="break-words min-w-0">{job.role}</span>
                <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-primary transition-colors shrink-0 mt-0.5" />
              </h3>

              <p className="text-sm text-zinc-500 mb-4 break-words">
                <span className="font-bold text-primary">{job.company}</span> •{" "}
                <span>{job.location}</span>
              </p>

              <p className="text-sm text-zinc-600 leading-relaxed font-light line-clamp-3 mb-2 break-words">
                {job.description}
              </p>
            </div>

            {/* Skill chips */}
            {job.skills && (
              <div className="pt-4 border-t border-zinc-100 flex flex-wrap gap-1.5 mt-6">
                {job.skills.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 text-zinc-600"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}
