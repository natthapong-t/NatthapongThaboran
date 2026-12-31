export type Language = "en" | "th";
export type Localized = Record<Language, string>;
export const copy = (en: string, th: string): Localized => ({ en, th });

export type Category = "mobile" | "web" | "ux" | "design";
export type ProjectStatus = "live" | "client" | "demo" | "exercise" | "concept";
export type JobType = "fullTime" | "freelance" | "coOp";

export interface Project {
  slug: string;
  title: Localized;
  category: Category;
  status: ProjectStatus;
  featured: boolean;
  cover: string | null;
  summary: Localized;
}

export interface JobExperience {
  slug: string;
  company: string;
  logo: string;
  type: JobType;
  role: Localized;
  period: Localized;
  location: Localized;
  summary: Localized;
  work: Localized[];
  tools: string[];
  projects: string[];
}

export interface GalleryImage {
  src: string;
  caption: Localized;
  width: number;
  height: number;
}

export interface CaseStudy {
  lead: Localized;
  role: Localized;
  links?: { label: Localized; href: string }[];
  note?: Localized;
  tools: string[];
  sections: {
    heading: Localized;
    body: Localized;
    images?: GalleryImage[];
    layout?: "continuous" | "compare";
    extra?: "rollout" | "tracker" | "review";
  }[];
}
