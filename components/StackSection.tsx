"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Terminal, GraduationCap, Award, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO, SKILL_CATEGORIES } from "@/data/portfolio-data";
import { useLanguage } from "@/context/LanguageContext";
import { UI_TRANSLATIONS, SKILL_CATEGORY_NAMES_TH } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";

export default function StackSection() {
  const { language } = useLanguage();
  const t = UI_TRANSLATIONS[language];

  const schoolName =
    language === "th" ? "มหาวิทยาลัยขอนแก่น" : PERSONAL_INFO.education.school;
  const degreeName =
    language === "th"
      ? "วิทยาศาสตรบัณฑิต (วิทยาการคอมพิวเตอร์)"
      : PERSONAL_INFO.education.degree;

  return (
    <section id="stack">
      <div className="bento-card rounded-2xl p-8 md:p-10 bg-white overflow-hidden relative">
        <h2 className="text-2xl font-bold text-zinc-900 mb-6 flex items-center gap-2">
          <Terminal className="w-6 h-6 text-primary" />
          <span>{t.stack.title}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category) => {
            const categoryTitle =
              language === "th"
                ? SKILL_CATEGORY_NAMES_TH[category.category] || category.category
                : category.category;
            return (
              <div key={category.category} className="space-y-3">
                <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider border-b border-zinc-200 pb-2 font-semibold">
                  {categoryTitle}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-default flex items-center gap-1.5 bg-zinc-50 border border-zinc-200/80 text-zinc-700 hover:border-primary/50 hover:text-primary"
                    >
                      {skill.icon ? (
                        <Image
                          src={skill.icon}
                          alt={skill.name}
                          width={14}
                          height={14}
                          unoptimized
                          className="w-3.5 h-3.5 object-contain"
                        />
                      ) : null}
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Education & Certifications Strip */}
        <div className="border-t border-zinc-100 pt-6 mt-8">
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-wider font-semibold mb-4 flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-primary" />
            <span>{t.stack.credentialsTitle}</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Education Card */}
            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-zinc-50/80 border border-zinc-200/80">
              <div className="w-10 h-10 rounded-lg bg-white border border-zinc-200 p-1 shrink-0 overflow-hidden">
                <Image
                  src={PERSONAL_INFO.education.logo}
                  alt={PERSONAL_INFO.education.school}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-900 truncate">
                  {schoolName}
                </p>
                <p className="text-xs text-zinc-600 truncate">{degreeName}</p>
                <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
                  {PERSONAL_INFO.education.period}
                </p>
              </div>
            </div>

            {/* Certifications */}
            {PERSONAL_INFO.certifications.map((cert) => (
              <Link
                key={cert.verifyUrl}
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("verify_certificate", { issuer: cert.issuer })
                }
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-50/80 border border-zinc-200/80 hover:border-primary/40 hover:bg-primary/5 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-white border border-zinc-200 flex items-center justify-center shrink-0 text-primary">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-zinc-900 group-hover:text-primary transition-colors truncate">
                      {cert.title}
                    </p>
                    <p className="text-xs text-zinc-600 truncate">
                      {cert.issuer} • {cert.date}
                    </p>
                    <p className="text-[11px] font-mono text-primary mt-0.5">
                      {t.stack.verifyCredential}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-primary shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
