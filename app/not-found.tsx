"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { labels } from "@/data/translations";

export default function NotFound() {
  const { language } = useLanguage();
  return (
    <div className="container-page inner-page">
      <p className="muted">404</p>
      <h1>{language === "th" ? "ไม่พบหน้านี้" : "Page not found"}</h1>
      <Link href="/projects" className="text-link">
        <ArrowLeft size={18} aria-hidden="true" /> {labels.allProjects[language]}
      </Link>
    </div>
  );
}
