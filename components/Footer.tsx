"use client";

import SectionLink from "./SectionLink";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import { labels } from "@/data/translations";

export default function Footer() {
  const { language } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container-page footer-row">
        <small>© {new Date().getFullYear()} {PERSONAL_INFO.name[language]}</small>
        <SectionLink href="#top">{labels.backToTop[language]} <ArrowUp size={15} aria-hidden="true" /></SectionLink>
      </div>
    </footer>
  );
}
