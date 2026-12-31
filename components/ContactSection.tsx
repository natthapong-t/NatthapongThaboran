"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO as info } from "@/data/portfolio-data";
import { labels } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";
import { ResumeLink } from "./PortfolioLinks";

function Email() {
  const th = useLanguage().language === "th";
  const email = useRef<HTMLAnchorElement>(null);
  const [result, setResult] = useState<"copied" | "manual" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(info.email);
      setResult("copied");
      trackEvent("copy_email", { location: "contact" });
    } catch {
      if (email.current) window.getSelection()?.selectAllChildren(email.current);
      setResult("manual");
    }
    timer.current = setTimeout(() => setResult(null), 3500);
  }

  return (
    <div className="email-row">
      <a ref={email} href={`mailto:${info.email}`}
        onClick={() => trackEvent("click_contact_channel", { channel: "email", location: "contact" })}>
        {info.email}
      </a>
      <button type="button" onClick={copyEmail} aria-label={th ? "คัดลอกอีเมล" : "Copy email"}>
        {result === "copied" ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span role="status" className="copy-result">
        {result === "copied" && (th ? "คัดลอกอีเมลแล้ว" : "Email copied")}
        {result === "manual" && (th ? "เลือกข้อความให้แล้ว กดคัดลอกได้เลย" : "Email selected. Use your device’s Copy command.")}
      </span>
    </div>
  );
}

export default function ContactSection() {
  const { language } = useLanguage();
  const th = language === "th";
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container-page">
        <h2 id="contact-title">{th ? "ติดต่อผม" : "Get in touch"}</h2>
        <Email />
        <div className="contact-options">
          <div>
            <h3>{th ? "งานประจำ" : "Hiring"}</h3>
            <p>{th ? "ส่งรายละเอียดตำแหน่งและทีมที่กำลังเปิดรับมาได้ทางอีเมลครับ"
              : "Email me about the role and the team I’d be joining."}</p>
            <div className="contact-links">
              <ResumeLink location="contact" />
              {[["LinkedIn", info.linkedinUrl], ["GitHub", info.githubUrl]].map(([name, href]) => (
                <a key={name} className="text-link" href={href} target="_blank" rel="noopener noreferrer"
                  onClick={() => trackEvent("click_contact_channel", { channel: name.toLowerCase(), location: "contact_hiring" })}>
                  {name} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3>{th ? "งานฟรีแลนซ์" : "Freelance projects"}</h3>
            <p>{th ? "เล่าให้ผมฟังได้เลยว่าใครจะใช้เว็บและอยากให้เขาทำอะไรได้ ถ้ามีเว็บเดิม ส่งลิงก์มาได้ครับ"
              : "Tell me who will use the site and what they need to do. If you already have a site, send me the link."}</p>
            <div className="contact-links">
              <a className="text-link" href={info.fastworkByobUrl} target="_blank" rel="noopener noreferrer"
                onClick={() => trackEvent("click_fastwork", { channel: "byob", location: "contact" })}>
                {labels.hire[language]} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="text-link" href={`tel:${info.phone.replaceAll(" ", "")}`}
                onClick={() => trackEvent("click_contact_channel", { channel: "phone", location: "contact_freelance" })}>
                {info.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
