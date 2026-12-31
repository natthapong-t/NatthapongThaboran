"use client";

import SectionLink, { usePendingSection } from "./SectionLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { labels } from "@/data/translations";
import { PERSONAL_INFO } from "@/data/portfolio-data";

const links = [
  { id: "projects", label: labels.projects, path: "/projects" },
  { id: "work", label: labels.experience, path: "/experiences" },
  { id: "stack", label: labels.skills },
];

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();
  usePendingSection();
  const onHome = pathname === "/";
  const th = language === "th";
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header" onBlur={(e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <a className="skip" href="#main">{th ? "ข้ามไปยังเนื้อหา" : "Skip to content"}</a>
      <div className="container-page header-row">
        <SectionLink href={onHome ? "#home" : "/#home"} aria-label={`${PERSONAL_INFO.name[language]} · ${labels.home[language]}`}
          className="wordmark" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 61 32" width="53" height="30" aria-hidden="true">
            <path fill="currentColor" d="M1 30V2h7l13 17V2h7v28h-7L8 13v17H1Zm30-28h24v6h-8.5v22h-7V8H31Z" />
            <circle cx="56" cy="26.5" r="4" fill="#c02a2d" />
          </svg>
        </SectionLink>
        <div className="languages" role="group" aria-label={th ? "ภาษา" : "Language"}>
          {(["en", "th"] as const).map((lang) => (
            <button key={lang} type="button" lang={lang} aria-pressed={language === lang}
              aria-label={lang === "en" ? "EN – English" : "TH – ภาษาไทย"} onClick={() => setLanguage(lang)}>
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <SectionLink className="nav-contact button primary" href={onHome ? "#contact" : "/#contact"} onClick={() => setOpen(false)}>
          {labels.contact[language]} <ArrowDownRight size={17} aria-hidden="true" />
        </SectionLink>
        <button
          type="button" ref={trigger} aria-controls="navigation" aria-expanded={open}
          aria-label={open ? (th ? "ปิดเมนู" : "Close menu") : (th ? "เปิดเมนู" : "Open menu")}
          className="toggle-menu" onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className="nav-links" data-open={open} aria-label={th ? "เมนูหลัก" : "Main"}>
          {links.map(({ id, label, path }) => (
            <SectionLink key={id} href={onHome ? `#${id}` : `/#${id}`} aria-current={path && pathname.startsWith(path) ? "location" : undefined}
              onClick={() => setOpen(false)}>{label[language]}</SectionLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
