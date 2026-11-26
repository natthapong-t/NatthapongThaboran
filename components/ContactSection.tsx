"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Mail,
  Phone,
  FileText,
  ArrowUpRight,
  Briefcase,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import { useLanguage } from "@/context/LanguageContext";
import { UI_TRANSLATIONS } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";

const FREELANCE_MAILTO_HREF = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
  "Project Inquiry — [Web / UX-UI]"
)}&body=${encodeURIComponent(
  "Hi Ton,\n\nProject Type:\nTimeline:\nBudget Range:\nBrief:\n"
)}`;

export default function ContactSection() {
  const { language } = useLanguage();
  const t = UI_TRANSLATIONS[language];
  const [copiedLocation, setCopiedLocation] = useState<
    "contact_hiring" | "contact_freelance" | null
  >(null);

  const handleCopyEmail = async (
    location: "contact_hiring" | "contact_freelance"
  ) => {
    trackEvent("copy_email", { location });
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedLocation(location);
      window.setTimeout(() => setCopiedLocation(null), 2000);
    } catch {}
  };

  const hiringLinks = [
    {
      name: "LinkedIn",
      label: "LinkedIn / natthapong-t",
      href: PERSONAL_INFO.linkedinUrl,
      icon: (
        <svg className="w-4 h-4 fill-[#0a66c2]" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      name: "GitHub",
      label: "github.com/natthapong-t",
      href: PERSONAL_INFO.githubUrl,
      icon: (
        <svg className="w-4 h-4 fill-zinc-900" viewBox="0 0 24 24">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      ),
    },
  ];

  const renderEmailRow = (
    location: "contact_hiring" | "contact_freelance",
    mailtoHref: string
  ) => {
    const isCopied = copiedLocation === location;
    return (
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <a
          href={mailtoHref}
          onClick={() =>
            trackEvent("click_contact_channel", { channel: "email", location })
          }
          className="flex items-center gap-3 text-zinc-600 hover:text-primary transition-colors group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center transition-transform group-hover:scale-105">
            <Mail className="w-4 h-4 text-zinc-700" />
          </div>
          <span className="text-sm font-medium">{PERSONAL_INFO.email}</span>
        </a>
        <button
          type="button"
          onClick={() => handleCopyEmail(location)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-xs font-mono text-zinc-700 transition-colors cursor-pointer"
          aria-label="Copy email address"
        >
          {isCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-semibold">
                {t.contact.copied}
              </span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-zinc-500" />
              <span>{t.contact.copyEmail}</span>
            </>
          )}
        </button>
      </div>
    );
  };

  return (
    <section id="contact" className="space-y-8">
      {/* Header */}
      <div className="px-2 space-y-3">
        <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 leading-tight tracking-tight">
          {t.contact.readyTitle}{" "}
          <span className="text-primary">{t.contact.nextProject}</span>
        </h2>
        <p className="text-zinc-600 text-base sm:text-lg max-w-2xl leading-relaxed">
          {t.contact.subtitle}
        </p>
      </div>

      {/* Dual-Audience Contact Cards (Symmetrical Row Alignment) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Card 1: For Hiring Teams */}
        <div className="bento-card rounded-2xl p-8 bg-white flex flex-col gap-6">
          <div className="space-y-2.5 md:min-h-[4.75rem]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono font-semibold w-fit">
              <Briefcase className="w-3.5 h-3.5 text-primary" />
              <span>{t.contact.hiringTitle}</span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {t.contact.hiringSubtitle}
            </p>
          </div>

          <div>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("view_resume", { location: "contact" })
              }
              className="group w-full inline-flex h-12 items-center justify-between rounded-xl bg-primary px-5 font-semibold text-white text-sm transition-colors hover:bg-primary-hover shadow-xs cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>{t.contact.resumeButton}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <p className="text-xs text-zinc-500 mt-2 px-1">
              {t.contact.resumeCaption}
            </p>
          </div>

          <div className="pt-5 border-t border-zinc-100 space-y-3">
            {renderEmailRow("contact_hiring", `mailto:${PERSONAL_INFO.email}`)}
            {hiringLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("click_contact_channel", {
                    channel: item.name.toLowerCase(),
                    location: "contact_hiring",
                  })
                }
                className="w-fit flex items-center gap-3 text-zinc-600 hover:text-primary transition-colors group cursor-pointer"
              >
                <div className="w-9 h-9 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center transition-transform group-hover:scale-105">
                  {item.icon}
                </div>
                <span className="text-sm font-medium">{item.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Card 2: For Freelance & Projects */}
        <div className="bento-card rounded-2xl p-8 bg-white flex flex-col gap-6">
          <div className="space-y-2.5 md:min-h-[4.75rem]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono font-semibold w-fit">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>{t.contact.freelanceTitle}</span>
            </div>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {t.contact.freelanceSubtitle}
            </p>
          </div>

          <div>
            <a
              href={PERSONAL_INFO.fastworkByobUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("click_fastwork", {
                  location: "contact",
                  channel: "byob",
                })
              }
              className="group w-full inline-flex h-12 items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 hover:bg-primary/5 hover:border-primary/40 px-5 font-semibold text-zinc-900 hover:text-primary text-sm transition-colors shadow-2xs cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5">
                <Image
                  src="/fastwork.svg"
                  alt="Fastwork"
                  width={18}
                  height={18}
                />
                <span>{t.contact.fastworkButton}</span>
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <p className="text-xs text-zinc-500 mt-2 px-1">
              {t.contact.fastworkTrust}
            </p>
          </div>

          <div className="pt-5 border-t border-zinc-100 space-y-3">
            {renderEmailRow("contact_freelance", FREELANCE_MAILTO_HREF)}
            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, "")}`}
              onClick={() =>
                trackEvent("click_contact_channel", {
                  channel: "phone",
                  location: "contact_freelance",
                })
              }
              className="w-fit flex items-center gap-3 text-zinc-600 hover:text-primary transition-colors group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center transition-transform group-hover:scale-105">
                <Phone className="w-4 h-4 text-zinc-700" />
              </div>
              <span className="text-sm font-medium">{PERSONAL_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
