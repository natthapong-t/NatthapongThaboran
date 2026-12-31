"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { EXPERIENCES } from "@/data/experiences";
import { jobTypes, labels } from "@/data/translations";
import type { JobType } from "@/lib/types";
import { BackLink } from "./PortfolioLinks";
import FilterBar from "./FilterBar";

export default function ExperienceSection({ archive = false }: { archive?: boolean }) {
  const { language } = useLanguage();
  const th = language === "th";
  const [type, setType] = useState<JobType | "all">("all");
  const jobs = EXPERIENCES.filter((job) => type === "all" || job.type === type);
  const JobHeading = archive ? "h2" : "h3";

  return (
    <section id="work" className={archive ? "container-page inner-page" : "home-section"} aria-labelledby="experience-title">
      {archive ? (
        <>
          <BackLink href="/#work">{labels.home[language]}</BackLink>
          <h1 id="experience-title">{labels.allExperience[language]}</h1>
          <FilterBar<JobType> label={th ? "กรองตามรูปแบบงาน" : "Filter by employment type"}
            options={jobTypes} value={type} onChange={setType} count={jobs.length} />
        </>
      ) : (
        <div className="section-heading">
          <h2 id="experience-title">{labels.allExperience[language]}</h2>
          <Link className="text-link" href="/experiences">
            {th ? "ดูประวัติการทำงาน" : "Browse experience"} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      )}
      <ul className="jobs">
        {jobs.map((job) => (
          <li key={job.slug}>
            <Link href={`/experiences/${job.slug}`} className="job">
              <Image src={job.logo} width={50} height={50} alt="" className="company-logo" />
              <div className="job-company">
                <JobHeading>{job.company}</JobHeading>
                <span>{jobTypes[job.type][language]}</span>
              </div>
              <div className="job-role">
                <p>{job.role[language]}</p>
                {archive && <p className="summary">{job.summary[language]}</p>}
              </div>
              <span className="job-dates">{job.period[language]}</span>
              <ArrowUpRight size={19} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
