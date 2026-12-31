"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO, SKILLS } from "@/data/portfolio-data";
import { labels } from "@/data/translations";

export default function StackSection() {
  const { language } = useLanguage();
  const { education, certificate } = PERSONAL_INFO;

  return (
    <section className="home-section background-section" id="stack" aria-labelledby="skills-title">
      <div>
        <h2 id="skills-title">{labels.skills[language]}</h2>
        <dl className="skills">
          {SKILLS.map(({ name, tools }) => (
            <div key={name.en}>
              <dt>{name[language]}</dt>
              <dd>{typeof tools === "string" ? tools : tools[language]}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h2>{language === "th" ? "การศึกษาและใบรับรอง" : "Education & certification"}</h2>
        <div className="education">
          <div>
            <h3>{education.school[language]}</h3>
            <p>{education.degree[language]} · {education.period[language]}</p>
          </div>
          <div>
            <a href={certificate.url} target="_blank" rel="noopener noreferrer" className="text-link">
              {certificate.title} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p>{certificate.issuer} · {certificate.date[language]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
