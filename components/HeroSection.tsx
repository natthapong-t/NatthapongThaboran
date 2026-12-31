"use client";

import SectionLink from "./SectionLink";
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
      <svg viewBox="0 0 124 106" className="signature" aria-hidden="true"
        fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth="3.4" transform="rotate(-9 63 35)">
          <path d="M17 54 Q24 29 32 12 C32 26 39 46 48 55 Q53 31 63 10" />
          <path d="M61 18 Q82 12 111 14 M88 14 Q78 35 74 56" />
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
            "ผมณัฐพงษ์ครับ เริ่มจากงาน UX/UI Design ก่อนจะมาเป็น Software Developer ที่ ธ.ก.ส. นอกเวลางานประจำก็รับงานฟรีแลนซ์ด้านออกแบบและพัฒนาเว็บไซต์ด้วยครับ"
          ) : (
            "Hi, I’m Natthapong. I started out in UX/UI design and now work as a software developer at BAAC. I also design and build websites for freelance clients."
          )}
        </p>
        <div className="actions">
          <SectionLink className="button primary" href="#projects"
            onClick={() => trackEvent("click_view_projects", { location: "hero" })}>
            {th ? "ดูผลงาน" : "View projects"} <ArrowDown size={17} aria-hidden="true" />
          </SectionLink>
          <ResumeLink location="hero" />
        </div>
      </div>
      <p className="location">
        <MapPin size={15} strokeWidth={1.8} aria-hidden="true" /> {PERSONAL_INFO.location[language]}
      </p>
    </section>
  );
}
