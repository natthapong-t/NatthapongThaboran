"use client";

import SectionLink from "./SectionLink";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import { labels } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";

export function ResumeLink({ location }: { location: "hero" | "contact" }) {
  const { language } = useLanguage();
  return (
    <a
      href={PERSONAL_INFO.resumeUrl}
      target="_blank" rel="noopener noreferrer"
      className={location === "hero" ? "button secondary" : "text-link"}
      onClick={() => trackEvent("view_resume", { location })}
    >
      {labels.resume[language]} <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  const Back = href.startsWith("/#") ? SectionLink : Link;
  return (
    <Back className="back-link" href={href}>
      <ArrowLeft size={17} aria-hidden="true" /> {children}
    </Back>
  );
}

interface AdjacentLink {
  title: string;
  href: string;
}

export function AdjacentLinks({ previous, next }: { previous: AdjacentLink; next: AdjacentLink }) {
  const th = useLanguage().language === "th";
  return (
    <nav className="adjacent" aria-label={th ? "ดูรายการอื่น" : "Browse more"}>
      <Link href={previous.href} rel="prev">
        <span><ArrowLeft size={16} aria-hidden="true" /> {th ? "ก่อนหน้า" : "Previous"}</span>
        {previous.title}
      </Link>
      <Link href={next.href} rel="next">
        <span>{th ? "ถัดไป" : "Next"} <ArrowLeft className="rotate-180" size={16} aria-hidden="true" /></span>
        {next.title}
      </Link>
    </nav>
  );
}
