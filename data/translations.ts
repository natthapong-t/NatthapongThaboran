import { copy, type Category, type JobType, type Localized, type ProjectStatus } from "@/lib/types";

export const categories = {
  mobile: copy("Mobile apps", "แอปมือถือ"),
  web: copy("Web development", "พัฒนาเว็บไซต์"),
  ux: copy("UX/UI design", "UX/UI Design"),
  design: copy("Web design", "ออกแบบเว็บไซต์"),
} satisfies Record<Category, Localized>;

export const statuses = {
  live: copy("Live", "เปิดใช้งานแล้ว"),
  client: copy("Client project · Live", "งานลูกค้า · เปิดใช้งานแล้ว"),
  demo: copy("Demo", "เว็บตัวอย่าง"),
  exercise: copy("Design exercise", "โจทย์ออกแบบ"),
  concept: copy("Visual concept", "งานคอนเซปต์"),
} satisfies Record<ProjectStatus, Localized>;

export const jobTypes = {
  fullTime: copy("Full-time", "งานประจำ"),
  freelance: copy("Freelance", "ฟรีแลนซ์"),
  coOp: copy("Internship & co-op", "ฝึกงานและสหกิจ"),
} satisfies Record<JobType, Localized>;

export const labels = {
  home: copy("Home", "หน้าแรก"),
  projects: copy("Projects", "ผลงาน"),
  experience: copy("Experience", "ประสบการณ์"),
  skills: copy("Skills", "ทักษะ"),
  contact: copy("Contact", "ติดต่อ"),
  resume: copy("View résumé (PDF)", "ดูเรซูเม่ (PDF)"),
  selected: copy("Selected projects", "ผลงานเด่น"),
  allProjects: copy("All projects", "ผลงานทั้งหมด"),
  allExperience: copy("Work experience", "ประสบการณ์ทำงาน"),
  all: copy("All", "ทั้งหมด"),
  tools: copy("Tools", "เครื่องมือที่ใช้"),
  work: copy("My role", "สิ่งที่ผมทำ"),
  reviews: copy("Fastwork reviews", "รีวิวจากลูกค้าบน Fastwork"),
  viewProject: copy("View project", "ดูผลงาน"),
  hire: copy("Hire me on Fastwork", "จ้างผ่าน Fastwork"),
  backToTop: copy("Back to top", "กลับด้านบน"),
};
