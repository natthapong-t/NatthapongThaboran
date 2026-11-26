"use client";

import React from "react";
import Link from "next/link";
import { Star, ArrowUpRight, ShieldCheck } from "lucide-react";
import { PERSONAL_INFO, TESTIMONIALS } from "@/data/portfolio-data";
import { useLanguage } from "@/context/LanguageContext";
import { UI_TRANSLATIONS } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";

export default function TestimonialsSection() {
  const { language } = useLanguage();
  const t = UI_TRANSLATIONS[language];

  const trustStats = [
    { value: "16", label: t.testimonials.statOrders },
    { value: "7", label: t.testimonials.statRepeat },
    { value: "100%", label: t.testimonials.statCompletion },
    { value: t.testimonials.statResponseValue, label: t.testimonials.statResponse },
  ];

  return (
    <section id="testimonials" className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between px-2 flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 mb-1 tracking-tight">
            {t.testimonials.title}
          </h2>
          <p className="text-zinc-500 text-sm mt-1">
            {t.testimonials.subtitle}
          </p>
        </div>

        <a
          href={PERSONAL_INFO.fastworkUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("click_verify_reviews", { location: "testimonials" })
          }
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
        >
          <span>{t.testimonials.verifyAll}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Compact 4-Column Verified Trust Bar */}
      <div className="bento-card rounded-2xl p-5 sm:p-6 bg-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-zinc-100">
          {trustStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`${idx > 0 ? "pt-3 md:pt-0 md:pl-6" : ""}`}
            >
              <p className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs font-mono text-zinc-500 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2-Column Verified 5.0★ Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TESTIMONIALS.map((item) => {
          const quote = language === "th" ? item.quoteTh : item.quoteEn;
          const role = language === "th" ? item.roleTh : item.roleEn;
          const date = language === "th" ? item.dateTh : item.dateEn;

          return (
            <div
              key={item.id}
              className="bento-card rounded-2xl p-6 sm:p-8 bg-white flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Stars + Rating + Date */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-700">
                      {item.rating.toFixed(1)}
                    </span>
                  </div>

                  <span className="text-xs font-mono text-zinc-400">
                    {date}
                  </span>
                </div>

                {/* Quote */}
                <blockquote className="text-zinc-700 text-sm sm:text-base leading-relaxed font-normal">
                  “{quote}”
                </blockquote>
              </div>

              {/* Footer: Author + Case Study Link / Verified Badge */}
              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-sm font-bold text-zinc-900">
                    {item.author}
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">{role}</p>
                </div>

                {item.projectSlug ? (
                  <Link
                    href={`/projects/${item.projectSlug}`}
                    onClick={() =>
                      trackEvent("open_project", {
                        slug: item.projectSlug!,
                        location: "testimonials",
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline shrink-0"
                  >
                    <span>{t.testimonials.viewCaseStudy}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-50 border border-zinc-200 text-[11px] font-mono text-zinc-600 hover:text-primary hover:border-primary/40 transition-colors shrink-0"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                    <span>{t.testimonials.verifiedBadge}</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
