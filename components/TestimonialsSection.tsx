"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO, TESTIMONIALS } from "@/data/portfolio-data";
import { labels } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";

export function Review({ review, showLink = false }: {
  review: (typeof TESTIMONIALS)[number];
  showLink?: boolean;
}) {
  const { language } = useLanguage();
  const slug = review.projectSlug;
  return (
    <figure className="review">
      <blockquote>“{review.quote[language]}”</blockquote>
      <figcaption>
        <strong>{review.author}</strong> · {review.date[language]}
        <p>{review.work[language]}</p>
        {showLink && slug && (
          <Link className="text-link" href={`/projects/${slug}`}
            onClick={() => trackEvent("open_project", { slug, location: "testimonials" })}>
            {labels.viewProject[language]} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </figcaption>
    </figure>
  );
}

export default function TestimonialsSection() {
  const { language } = useLanguage();
  const th = language === "th";
  return (
    <section id="testimonials" className="home-section" aria-labelledby="reviews-title">
      <div className="section-heading">
        <h2 id="reviews-title">{labels.reviews[language]}</h2>
        <a className="text-link" href={PERSONAL_INFO.fastworkUrl} target="_blank" rel="noopener noreferrer"
          onClick={() => trackEvent("click_verify_reviews", { location: "testimonials" })}>
          {th ? "ดูทั้ง 14 รีวิวบน Fastwork" : "Read all 14 reviews"} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <p className="review-stats">
        <span>{th ? "รับงาน 16 ครั้ง" : "16 orders"}</span>
        <span>{th ? "ลูกค้า 9 ราย" : "9 clients"}</span>
        <span>{th ? "จ้างซ้ำ 7 ครั้ง" : "7 repeat hires"}</span>
      </p>
      <div className="reviews">
        {TESTIMONIALS.map((review) => <Review key={review.author} review={review} showLink />)}
      </div>
    </section>
  );
}
