"use client";

import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import { trackEvent } from "@/lib/analytics";
import { ResumeLink } from "./PortfolioLinks";

function Portrait() {
  return (
    <div className="portrait">
      <Image src={PERSONAL_INFO.avatar} width={742} height={742} sizes="(max-width: 760px) 88px, 240px"
        alt="" preload />
      <svg viewBox="0 0 124 106" className="signature" aria-label="Ton" role="img"
        fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth="3.4" transform="rotate(-9 63 35)">
          <path d="M11 19 Q37 10 68 12 M40 16 Q31 33 27 56" />
          <path d="M57 32 C49 27 36 48 45 53 C55 59 67 35 58 32 C54 37 63 43 74 34 L68 53 C79 32 91 24 86 39 S86 57 106 40" />
        </g>
        <path strokeWidth="2.6" d="M90 66 Q81 87 20 90 M34 78 18 90 37 99" />
      </svg>
      <svg viewBox="0 0 54 51" className="rays" aria-hidden="true" fill="none"
        stroke="currentColor" strokeWidth="3.6" strokeLinecap="round">
        <path d="M6 43 25 35 M16 12 34 27 M40 3 45 19" />
      </svg>
    </div>
  );
}

export default function HeroSection() {
  const { language } = useLanguage();
  const th = language === "th";
  return (
    <section id="home" className="hero" aria-labelledby="name">
      <Portrait />
      <div className="hero-copy">
        <h1 id="name">{PERSONAL_INFO.name[language]}</h1>
        <p className="role" lang="en">{PERSONAL_INFO.role}</p>
        <p className="intro">
          {th ? (
            <>ผมออกแบบหน้าจอใหม่และเขียนโค้ด Flutter ให้ <strong>Astaffs</strong> แอปลงเวลาและยื่นลาสำหรับพนักงาน ธ.ก.ส. กว่า 20,000 คน</>
          ) : (
            <>I redesigned the interface and rebuilt the Flutter front end for <strong>Astaffs</strong>, a timekeeping and leave app for over 20,000 BAAC employees.</>
          )}
        </p>
        <div className="actions">
          <a className="button primary" href="#projects"
            onClick={() => trackEvent("click_view_projects", { location: "hero" })}>
            {th ? "ดูผลงาน" : "View projects"} <ArrowDown size={17} aria-hidden="true" />
          </a>
          <ResumeLink location="hero" />
        </div>
      </div>
      <p className="location">
        <MapPin size={15} strokeWidth={1.8} aria-hidden="true" /> {PERSONAL_INFO.location[language]}
      </p>
    </section>
  );
}
