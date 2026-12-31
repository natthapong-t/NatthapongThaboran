import { copy } from "@/lib/types";

export const PERSONAL_INFO = {
  name: copy("Natthapong Thaboran", "ณัฐพงษ์ ทาโบราณ"),
  role: "Software Developer & UX/UI Designer",
  location: copy("Bangkok, Thailand", "กรุงเทพฯ ประเทศไทย"),
  phone: "+66 63 397 7863",
  email: "natthapong.nth@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/12ECYqCXwx4SPjoqO_mcFD_I3QUcQPxiX/view?usp=drive_link",
  fastworkUrl: "https://fastwork.co/user/natnth",
  fastworkByobUrl:
    "https://fastwork.co/byob/GENecAHQGU?openExternalBrowser=1&source=byob",
  linkedinUrl: "https://www.linkedin.com/in/natthapong-t-8938b2313",
  githubUrl: "https://github.com/natthapong-t",
  avatar: "/me.jpg",
  education: {
    school: copy("Khon Kaen University", "มหาวิทยาลัยขอนแก่น"),
    degree: copy("B.Sc. in Computer Science", "วิทยาศาสตรบัณฑิต สาขาวิชาวิทยาการคอมพิวเตอร์"),
    period: copy("2019–2023", "2562–2566"),
  },
  certificate: {
    title: "Foundations of User Experience (UX) Design",
    issuer: "Google",
    date: copy("Feb 2023", "ก.พ. 2566"),
    url: "https://coursera.org/verify/WFVTSXH55CL6",
  },
};

export const TESTIMONIALS = [
  {
    author: "Whale Services",
    work: copy("Company website", "เว็บไซต์บริษัท"),
    date: copy("Jan 2026", "ม.ค. 2569"),
    quote: copy(
      "Great work — already my 2nd time hiring! Thank you so much :)",
      "ดีมากค่ะ จ้างซ้ำครั้งที่ 2 แล้ว ขอบคุณมากนะคะ :)",
    ),
    projectSlug: "whale-services-website",
  },
  {
    author: "Stevejim",
    work: copy("TipBoxMe, UX/UI consulting and mobile PWA", "TipBoxMe งานที่ปรึกษา UX/UI และเว็บแอปบนมือถือ"),
    date: copy("Apr 2026", "เม.ย. 2569"),
    quote: copy(
      "Great follow-through — explains everything clearly in detail and is very helpful with revisions and improvements. Definitely recommend hiring!",
      "ติดตามงานดีมากๆครับ อธิบายงานเข้าใจละเอียดและช่วยเหลือแก้ไขปรับปรุงได้ดีมากๆ ขอแนะนำจ้างงานได้เลยครับชัวร์",
    ),
  },
];

export const SKILLS = [
  { name: copy("Web", "เว็บไซต์"), tools: "Next.js, React, TypeScript, Tailwind CSS, Mantine" },
  { name: copy("Mobile", "แอปมือถือ"), tools: "Flutter, Dart, React Native" },
  { name: copy("Backend", "ระบบหลังบ้าน"), tools: "C#, .NET Core, PostgreSQL, SQL Server" },
  {
    name: copy("UX/UI design", "ออกแบบ UX/UI"),
    tools: copy(
      "Figma, user interviews, wireframes, prototyping, usability testing",
      "Figma, สัมภาษณ์ผู้ใช้, วาดโครงหน้าจอ, ทำต้นแบบและทดสอบกับผู้ใช้",
    ),
  },
  { name: copy("Deployment", "นำระบบขึ้นใช้งาน"), tools: "Git, GitLab CI/CD, Docker, Nginx, Vercel, Railway" },
];
