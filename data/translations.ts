import { Language } from "@/context/LanguageContext";
import { PERSONAL_INFO, PROJECTS, EXPERIENCES } from "@/data/portfolio-data";
import { Project, JobExperience } from "@/lib/types";

export const UI_TRANSLATIONS = {
  en: {
    nav: {
      home: "Home",
      work: "Work",
      stack: "Stack",
      projects: "Projects",
      contact: "Contact",
      contactCta: "Let's Talk",
      menu: "Menu",
      portfolioSuffix: "'s Portfolio",
    },
    hero: {
      devTag: "Software Developer",
      designerTag: "UX/UI Designer",
      resumeCta: "View Resume",
      viewProjects: "View Projects",
      trackRecord: "Track Record",
      availabilityNote:
        "2+ yrs Full-Time & Independent • Open to Full-Time & Selected Projects",
      nationality: "Thai",
      location: "Bangkok, Thailand",
    },
    work: {
      title: "Work Experience",
      subtitle:
        "My professional journey across software engineering and product design.",
      viewAll: "View All Experiences",
      current: "Present",
      coOpBadge: "Internship & Co-op",
    },
    stack: {
      title: "Skills & Proficiencies",
      credentialsTitle: "Education & Certifications",
      verifyCredential: "Verify Credential",
    },
    projects: {
      title: "Featured Projects",
      subtitle: "A collection of projects I've worked on.",
      seeAll: "all projects",
      viewAllCta: "Explore all 8 projects (incl. UX Redesigns & Case Studies)",
      viewProjects: "View Projects",
      backHome: "Back to Home",
      filterAll: "All",
      filterWebDev: "Web Development",
      filterWebDesign: "Web Design",
      filterMobileApp: "Mobile Application",
      filterUxCaseStudy: "UX/UI Case Study",
    },
    projectDetail: {
      backToProjects: "Back to Projects",
      liveDemo: "Live Demo",
      figmaDesign: "Figma Design",
      figmaPrototype: "Figma Prototype",
      playStore: "Google Play Store",
      liveWebsite: "Live Website",
      overview: "Overview",
      role: "Role & Contribution",
      ownership: "Ownership & Scope",
      impact: "Key Impact",
      techStack: "Tech Stack",
      techStackDesc:
        "Technologies and tools chosen to achieve performance, clean maintenance, and seamless UX.",
      problemTitle: "Key Challenge & Problem",
      solutionTitle: "The Solution & Strategy",
      processTitle: "Execution & Process",
      outcomeTitle: "Tangible Impact & Outcomes",
      visualsTitle: "Project Visuals",
      zoomHint: "Click any visual to enlarge",
      closeLightbox: "Close",
      prevProject: "Previous Project",
      nextProject: "Next Project",
      notice: "Notice:",
    },
    experienceDetail: {
      backToExperiences: "Back to Experiences",
      overview: "Company Overview",
      coreStack: "Core Stack",
      achievementsTitle: "Key Achievements & Contributions",
      nextExperience: "Next Experience",
      prevRole: "Previous Role",
      nextRole: "Next Role",
      allExperiences: "Work Experience",
      filterAll: "All",
      filterFullTime: "Full-time",
      filterFreelance: "Freelance",
      filterCoOp: "Internship & Co-op",
      defaultStackCaption:
        "Leveraging core technologies to build scalable, resilient, and performant solutions.",
    },
    contact: {
      readyTitle: "Ready to start your",
      nextProject: "next project?",
      subtitle:
        "Open to Software Developer & UX/UI Designer roles, as well as selected freelance web & product builds.",
      hiringTitle: "For Hiring Teams",
      hiringSubtitle:
        "Full-time Software Developer or UX/UI Designer opportunities.",
      resumeButton: "Download Resume (PDF)",
      resumeCaption: "Latest CV • Full-time Software Dev & UX/UI",
      freelanceTitle: "For Freelance & Projects",
      freelanceSubtitle:
        "End-to-end UX/UI design and web development for your business.",
      fastworkButton: "Hire via Fastwork",
      fastworkTrust:
        "16 orders • 7 repeat hires • 100% completion • 0% extra fee",
      copyEmail: "Copy",
      copied: "Copied",
    },
    testimonials: {
      title: "Client Feedback",
      subtitle: "Verified 5.0★ reviews from real clients on Fastwork.",
      verifyAll: "Verify all 14 reviews on Fastwork",
      viewCaseStudy: "View Case Study",
      verifiedBadge: "Verified via Fastwork",
      statOrders: "Completed Orders",
      statRepeat: "Repeat Hires",
      statCompletion: "Completion Rate",
      statResponse: "Avg. Response",
      statResponseValue: "~3 min",
    },
    footer: {
      rights: "All rights reserved.",
      designedWith:
        "Designed and built with Next.js, TypeScript, and Tailwind CSS.",
    },
  },
  th: {
    nav: {
      home: "หน้าแรก",
      work: "ประสบการณ์",
      stack: "ทักษะ",
      projects: "ผลงาน",
      contact: "ติดต่อ",
      contactCta: "ติดต่อร่วมงาน",
      menu: "เมนู",
      portfolioSuffix: " — แฟ้มสะสมผลงาน",
    },
    hero: {
      devTag: "Software Developer",
      designerTag: "UX/UI Designer",
      resumeCta: "ดูเรซูเม่ (CV)",
      viewProjects: "ดูผลงานเด่น",
      trackRecord: "สถิติและผลงาน",
      availabilityNote:
        "ประสบการณ์ 2+ ปี (ประจำ & อิสระ) • เปิดรับงานประจำและโปรเจกต์คัดเลือก",
      nationality: "ไทย",
      location: "กรุงเทพมหานคร, ประเทศไทย",
    },
    work: {
      title: "ประสบการณ์ทำงาน",
      subtitle:
        "เส้นทางการทำงานด้านวิศวกรรมซอฟต์แวร์และการออกแบบผลิตภัณฑ์ดิจิทัล",
      viewAll: "ดูประวัติการทำงานทั้งหมด",
      current: "ปัจจุบัน",
      coOpBadge: "ฝึกงาน & สหกิจ",
    },
    stack: {
      title: "ทักษะและความเชี่ยวชาญ",
      credentialsTitle: "การศึกษาและใบรับรอง",
      verifyCredential: "ตรวจสอบใบรับรอง",
    },
    projects: {
      title: "ผลงานเด่น",
      subtitle: "รวมผลงานและระบบที่เคยพัฒนาและออกแบบ",
      seeAll: "ดูโปรเจกต์ทั้งหมด",
      viewAllCta: "ดูผลงานทั้งหมด 8 ชิ้น (รวม UX Redesign & Case Study)",
      viewProjects: "ดูผลงานทั้งหมด",
      backHome: "กลับสู่หน้าแรก",
      filterAll: "ทั้งหมด",
      filterWebDev: "Web Development",
      filterWebDesign: "Web Design",
      filterMobileApp: "Mobile Application",
      filterUxCaseStudy: "UX/UI Case Study",
    },
    projectDetail: {
      backToProjects: "กลับสู่หน้ารวมผลงาน",
      liveDemo: "ดูตัวอย่างระบบจริง",
      figmaDesign: "ไฟล์ดีไซน์ Figma",
      figmaPrototype: "ทดลองเล่น Prototype",
      playStore: "Google Play Store",
      liveWebsite: "เข้าสู่เว็บไซต์จริง",
      overview: "ภาพรวมโครงการ",
      role: "บทบาทและความรับผิดชอบ",
      ownership: "ขอบเขตความรับผิดชอบ",
      impact: "ผลลัพธ์หลัก",
      techStack: "Tech Stack",
      techStackDesc:
        "เทคโนโลยีและเครื่องมือที่คัดสรรเพื่อประสิทธิภาพ ความปลอดภัย และการใช้งานที่ราบรื่น",
      problemTitle: "โจทย์และความท้าทายหลัก (Problem)",
      solutionTitle: "แนวทางการแก้ปัญหาและกลยุทธ์ (Solution)",
      processTitle: "ขั้นตอนการดำเนินงาน (Execution & Process)",
      outcomeTitle: "ผลลัพธ์และความสำเร็จที่วัดผลได้ (Outcomes)",
      visualsTitle: "ภาพตัวอย่างระบบ (Project Visuals)",
      zoomHint: "คลิกที่ภาพเพื่อขยายดูรายละเอียด",
      closeLightbox: "ปิด",
      prevProject: "โปรเจกต์ก่อนหน้า",
      nextProject: "โปรเจกต์ถัดไป",
      notice: "ข้อชี้แจง:",
    },
    experienceDetail: {
      backToExperiences: "กลับสู่หน้ารวมประสบการณ์",
      overview: "ภาพรวมองค์กร",
      coreStack: "เทคโนโลยีหลัก (Core Stack)",
      achievementsTitle: "ผลงานสำคัญและความรับผิดชอบหลัก",
      nextExperience: "ประสบการณ์ถัดไป",
      prevRole: "ประสบการณ์ก่อนหน้า",
      nextRole: "ประสบการณ์ถัดไป",
      allExperiences: "ประสบการณ์ทำงานทั้งหมด",
      filterAll: "ทั้งหมด",
      filterFullTime: "งานประจำ (Full-time)",
      filterFreelance: "ฟรีแลนซ์ (Freelance)",
      filterCoOp: "ฝึกงาน & สหกิจ",
      defaultStackCaption:
        "เลือกใช้เครื่องมือและเทคโนโลยีที่เหมาะสม เพื่อสร้างระบบที่รองรับการขยายตัวและมีประสิทธิภาพสูง",
    },
    contact: {
      readyTitle: "พร้อมเริ่มต้นสร้างสรรค์",
      nextProject: "โปรเจกต์ใหม่ของคุณหรือยัง?",
      subtitle:
        "เปิดรับทั้งตำแหน่งงานประจำ Software Developer / UX/UI Designer และงานพัฒนาเว็บหรือออกแบบผลิตภัณฑ์สำหรับธุรกิจ",
      hiringTitle: "สำหรับทีมสรรหาบุคลากร (HR / Hiring Team)",
      hiringSubtitle:
        "สนใจร่วมงานประจำในตำแหน่ง Software Developer หรือ UX/UI Designer",
      resumeButton: "ดาวน์โหลดเรซูเม่ (PDF)",
      resumeCaption: "เรซูเม่ล่าสุด • พร้อมร่วมงานประจำ",
      freelanceTitle: "สำหรับเจ้าของธุรกิจ / งานฟรีแลนซ์",
      freelanceSubtitle:
        "รับออกแบบ UX/UI และพัฒนาเว็บไซต์ครบวงจรตั้งแต่ดีไซน์จนขึ้นระบบจริง",
      fastworkButton: "จ้างงานผ่าน Fastwork",
      fastworkTrust:
        "ส่งมอบแล้ว 16 ออเดอร์ • จ้างซ้ำ 7 ครั้ง • งานสำเร็จ 100% • ไม่มีค่าธรรมเนียมเพิ่ม",
      copyEmail: "คัดลอก",
      copied: "คัดลอกแล้ว",
    },
    testimonials: {
      title: "เสียงตอบรับจากลูกค้าจริง",
      subtitle: "รีวิว 5.0★ จริงที่ตรวจสอบได้จากผู้ว่าจ้างบน Fastwork",
      verifyAll: "ดูรีวิวทั้งหมด 14 รายการบน Fastwork",
      viewCaseStudy: "ดู Case Study",
      verifiedBadge: "ยืนยันรีวิวบน Fastwork",
      statOrders: "ออเดอร์สำเร็จ",
      statRepeat: "กลับมาจ้างซ้ำ",
      statCompletion: "อัตราความสำเร็จ",
      statResponse: "ตอบกลับเฉลี่ย",
      statResponseValue: "~3 นาที",
    },
    footer: {
      rights: "สงวนลิขสิทธิ์ทั้งหมด",
      designedWith:
        "ออกแบบและพัฒนาด้วย Next.js, TypeScript และ Tailwind CSS",
    },
  },
};

export const PERSONAL_INFO_TH = {
  ...PERSONAL_INFO,
  name: "ณัฐพงษ์ ทาโบราณ",
  role: "Software Developer & UX/UI Designer",
  headlinePrefix: "ออกแบบและพัฒนา",
  headlineAccent: "ผลิตภัณฑ์ดิจิทัลที่ใช้งานได้จริง",
  shortBio:
    "Software Developer และ UX/UI Designer ที่เปลี่ยนโจทย์ธุรกิจที่ซับซ้อนให้เป็นเว็บและแอปมือถือที่ใช้งานง่ายและพร้อมขึ้นระบบจริง — ตั้งแต่ UX Research และ Figma Prototype จนถึง Next.js, Flutter และ .NET Core",
  stats: [
    { value: "20,000+", label: "ผู้ใช้งานระดับองค์กร (ธ.ก.ส.)", highlight: true },
    { value: "16", label: "งานลูกค้าส่งมอบสำเร็จ", highlight: false },
  ],
};

export const SKILL_CATEGORY_NAMES_TH: Record<string, string> = {
  Frontend: "ฟรอนต์เอนด์ (Frontend)",
  Design: "การออกแบบ (UX/UI Design)",
  "Backend & Database": "แบ็กเอนด์ & ฐานข้อมูล (Backend & DB)",
  Mobile: "โมบายแอปพลิเคชัน (Mobile App)",
  "Tools & Deployment": "เครื่องมือ & การขึ้นระบบ (Tools & DevOps)",
};

export const PROJECTS_TH: Record<string, Partial<Project>> = {
  "baac-astaffs": {
    category: "โมบายแอปพลิเคชัน",
    statusBadge: "ใช้งานจริง",
    type: "แอปพลิเคชันมือถือระดับองค์กร",
    impact: "พนักงานกว่า 20,000 คน • Redesign UX/UI ใหม่ทั้งหมด",
    ownership:
      "UX/UI Redesign & Flutter Frontend เต็มรูปแบบ • พัฒนาและนำร่อง .NET Core Microservices",
    summary:
      "ออกแบบ UX/UI ใหม่ทั้งหมดและพัฒนาหน้าบ้าน Flutter สำหรับแอป HR พนักงาน ธ.ก.ส. กว่า 20,000 คน พร้อมพัฒนา Backend C# .NET Core Microservices เพื่อแทนที่ระบบ Monolith เดิม",
    description:
      "แอปพลิเคชันมือถือระดับองค์กรสำหรับพนักงาน ธ.ก.ส. ทั่วประเทศกว่า 20,000 คน ครอบคลุมการยื่นขอลา ลงเวลาทำงาน ข่าวสารภายใน และขั้นตอนอนุมัติ รับช่วงต่อจากแอปเดิมที่ UX/UI ล้าสมัยและใช้ Backend .NET Framework แบบ Monolith ที่หยุดพัฒนามานาน จึงออกแบบ UX/UI ใหม่ทั้งหมดบน Figma เขียนโค้ดฝั่ง Flutter ใหม่ตามดีไซน์ และพัฒนา .NET Core Microservices ใหม่ (ผ่าน GitLab CI/CD และ Docker สู่ Harbor) พร้อมทดสอบร่วมกับแอปแล้วระหว่างเตรียมย้ายระบบจริงอย่างรอบคอบให้สอดคล้องกับโครงสร้างการลงเวลาประจำวัน",
    role: [
      "UX/UI Designer (ออกแบบ UX/UI ใหม่ทั้งหมด)",
      "Flutter Mobile Developer (พัฒนาแอปมือถือ)",
      "Backend Developer (.NET Core Microservices)",
    ],
    problem:
      "แอปพลิเคชัน HR เดิมสำหรับพนักงานกว่า 20,000 คนมี UX/UI ที่ล้าสมัยใช้งานยาก และพึ่งพา Backend .NET Framework แบบ Monolith ที่หยุดพัฒนามานาน ทำให้การปรับปรุงฟีเจอร์และบำรุงรักษาระบบทำได้ช้า",
    solution: [
      "ออกแบบ UX/UI และ User Flow ใหม่ทั้งหมดบน Figma ให้กระชับและเหมาะกับการใช้งานประจำวัน",
      "เขียนโค้ดหน้าบ้าน Flutter & Dart ใหม่ทั้งหมดให้ตรงตามดีไซน์ที่ออกแบบไว้",
      "พัฒนา Backend C# .NET Core Microservices ชุดใหม่เพื่อทดแทนระบบ Monolith เดิม",
      "วางระบบ CI/CD อัตโนมัติด้วย GitLab และ Docker ขึ้นสู่ Harbor registry ภายในธนาคาร",
    ],
    process: [
      "วิเคราะห์ปัญหาการใช้งานเดิมและออกแบบ UX/UI ใหม่ทั้งระบบบน Figma",
      "พัฒนาฝั่ง Flutter Frontend และทดสอบเชื่อมต่อ API ใหม่ร่วมกับแอป",
      "พัฒนา C# .NET Core Microservices และทำ Containerization ขึ้น Harbor",
      "วางแผนการสลับขึ้นระบบหลังบ้านจริงอย่างรอบคอบเพื่อไม่ให้กระทบการลงเวลาประจำวันของพนักงาน",
    ],
    outcome: [
      "แอป Flutter โฉมใหม่ออกใช้งานจริงแล้วสำหรับพนักงานธนาคารกว่า 20,000 คนทั่วประเทศ",
      "พัฒนาและทดสอบ .NET Core Microservices ร่วมกับตัวแอปเรียบร้อยแล้ว อยู่ระหว่างเตรียมเปลี่ยนผ่านจากระบบเดิมอย่างปลอดภัยต่อระบบลงเวลาประจำวัน",
    ],
  },
  "hrds-portal": {
    category: "พัฒนาเว็บไซต์",
    statusBadge: "ผ่าน CAB แล้ว",
    type: "ระบบบริการข้อมูลและกำกับดูแลข้อมูล HR ระดับองค์กร",
    impact: "รับผิดชอบ 100% ตั้งแต่ต้นจนจบ • Workflow ไร้กระดาษตาม PDPA",
    ownership:
      "เจ้าของโปรเจกต์ 100% (UX/UI, Frontend, Backend, DB & Integration)",
    summary:
      "พอร์ทัลบริการและกำกับดูแลข้อมูลทรัพยากรบุคคลสำหรับ ธ.ก.ส. มีระบบ Data Catalog, กระบวนการอนุมัติตามลำดับขั้น, ซิงค์ข้อมูล SAP HR และระบบติดตามการทำลายข้อมูลตาม PDPA",
    description:
      "HR Data Service (HRDS) คือแพลตฟอร์มระดับองค์กรของ ธ.ก.ส. สำหรับขอใช้ อนุมัติ และจัดส่งชุดข้อมูล HR ภายใต้การปฏิบัติตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) อย่างเคร่งครัด ครอบคลุมตั้งแต่การค้นหาข้อมูลใน Catalog, ขั้นตอนการขอข้อมูลพร้อมระบุวัตถุประสงค์, ลำดับการอนุมัติตามสายงาน (ผู้บังคับบัญชา, ผู้อำนวยการฝ่าย, ผู้ดูแล HRIS), การจัดส่งไฟล์ที่ปลอดภัยผ่าน MinIO และการติดตามการทำลายข้อมูลเมื่อหมดอายุ",
    role: [
      "Full-Stack Developer (นักพัฒนาฟูลสแต็ก)",
      "Backend Architect (ผู้ออกแบบสถาปัตยกรรมหลังบ้าน)",
      "UX/UI Designer (ผู้ออกแบบ UX/UI)",
    ],
    problem:
      "การขอข้อมูลพนักงานเพื่อใช้งานข้ามฝ่ายและสาขาเดิมใช้เอกสารกระดาษและอีเมล ทำให้ขาดการตรวจสอบ ไม่มีแคตตาล็อกข้อมูลส่วนกลาง และเสี่ยงต่อการผิดกฎหมาย PDPA เนื่องจากไม่มีการติดตามการทำลายข้อมูลเมื่อครบกำหนด",
    solution: [
      "Data Catalog: ระบบค้นหาชุดข้อมูล แบ่งประเภทข้อมูลทั่วไปกับข้อมูลส่วนบุคคล PDPA พร้อมระบุวัตถุประสงค์ RoPA",
      "Multi-Tier Approval: ขั้นตอนการอนุมัติตามสายงาน (ผู้บังคับบัญชา, ผู้อำนวยการฝ่าย, ผู้ดูแล HRIS)",
      "Secure Delivery: จัดส่งไฟล์รายงานผ่าน MinIO Object Storage เข้ารหัส พร้อม Signed URL ที่มีอายุจำกัด",
      "Data Destruction: ระบบติดตามและยืนยันการทำลายข้อมูลหลังสิ้นสุดการใช้งานตาม PDPA",
      "Enterprise Integration: เชื่อมต่อ SSO iAuthenX ของธนาคาร และซิงค์ข้อมูลพนักงานจาก SAP HR",
    ],
    process: [
      "ค้นหาและวิเคราะห์ความต้องการร่วมกับผู้บริหารฝ่าย HR และเจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล",
      "ออกแบบ UX/UI ใน Figma ทั้งแดชบอร์ดระดับองค์กรและวิซาร์ดการขอข้อมูลหลายขั้นตอน",
      "ออกแบบสถาปัตยกรรมฐานข้อมูลใน SQL Server ผ่าน Entity Framework Core",
      "พัฒนาระบบ Backend RESTful API ด้วย C# .NET Core ร่วมกับ JWT Authorization และ MinIO SDK",
      "พัฒนา Frontend ด้วย Next.js, TypeScript และ Tailwind CSS",
    ],
    outcome: [
      "รับผิดชอบออกแบบและพัฒนาครบ 100% ด้วยตนเอง ทั้ง UX/UI, ฐานข้อมูล, Full-stack และการเชื่อมต่อ SSO/SAP",
      "ผ่านการพิจารณาจากคณะกรรมการเปลี่ยนแปลงระบบ (CAB) ของธนาคารแล้ว และเตรียมพร้อมสำหรับขึ้นระบบจริง (Production Rollout)",
      "วางโครงสร้างเพื่อเปลี่ยนกระบวนการขอข้อมูลกระดาษเป็นระบบดิจิทัลที่ตรวจสอบได้ตาม PDPA สำหรับพนักงานกว่า 20,000 คน",
    ],
  },
  "nayoo-wasadudee": {
    category: "UX/UI Case Study",
    statusBadge: "ใช้งานจริง",
    type: "ฟีเจอร์ B2B2C แพลตฟอร์มอสังหาฯ & UX Research",
    impact:
      "ฟีเจอร์อสังหาฯ B2B2C • สัมภาษณ์ผู้ใช้ 5 กลุ่ม & ทดสอบ Wireframe 6 แบบ",
    ownership:
      "UX/UI Designer (วิจัยผู้ใช้, Wireframe, ทดสอบ และ UI สุดท้าย) @ NaYoo",
    summary:
      "ออกแบบฟีเจอร์ 'วัสดุดี' บนแพลตฟอร์มอสังหาริมทรัพย์น่าอยู่ครอบคลุม 9 จังหวัด — อ้างอิงจากการสัมภาษณ์ผู้ใช้ 5 กลุ่มและทดสอบ High-Fidelity Wireframe 6 รูปแบบ",
    description:
      "ออกแบบ UX Research และ UI สำหรับฟีเจอร์ 'วัสดุดี' บนเว็บไซต์น่าอยู่ แพลตฟอร์มที่อยู่อาศัยที่ดำเนินการใน 9 จังหวัดร่วมกับพันธมิตรอย่าง SCG และโครงการบ้านต่าง ๆ เพื่อช่วยให้ผู้ซื้อบ้านเปรียบเทียบคุณภาพวัสดุและแบรนด์ได้อย่างโปร่งใส พร้อมเชื่อมธุรกิจ B2B2C ระหว่างแบรนด์วัสดุกับเจ้าของโครงการ",
    role: [
      "UX Researcher (วิจัยและสัมภาษณ์ผู้ใช้)",
      "UX/UI Designer (ออกแบบประสบการณ์และหน้าจอ)",
      "Design System Contributor (พัฒนา Component ใน Figma)",
    ],
    problem:
      "ผู้ซื้อบ้านที่เปรียบเทียบโครงการในทำเลและราคาใกล้เคียงกันมักขาดข้อมูลที่เชื่อถือได้เรื่องวัสดุและแบรนด์ที่ใช้จริง ขณะเดียวกันแบรนด์วัสดุก่อสร้างก็ยังไม่มีช่องทางเชื่อมต่อกับผู้ซื้อผ่านหน้าข้อมูลโครงการอย่างชัดเจน",
    solution: [
      "ส่วนแสดงวัสดุดีในหน้าโครงการ: ออกแบบโมดูลแสดงวัสดุแยกตามจุดของบ้าน (หลังคา ผนัง ฐานราก) พร้อมแบรนด์และสเปกที่ผ่านการรับรอง",
      "จัดหมวดหมู่ตามงานก่อสร้าง: ปรับจากรายการรวมมาแยกตามหมวดงานโครงสร้าง สถาปัตยกรรม และสุขาภิบาลตามผลทดสอบผู้ใช้",
      "Badge บนการ์ดโครงการ: ทดสอบและปรับการจัดวาง Badge 'วัสดุดี' บนการ์ดค้นหาบ้านให้ไล่ระดับสายตาจากบนลงล่าง",
      "Design System & LINE OA: จัดทำ Figma Auto Layout Components และเชื่อมประสบการณ์บน LINE OA สำหรับนายหน้า",
    ],
    process: [
      "Discover: สัมภาษณ์และสำรวจ 5 กลุ่มหลัก (ผู้ใช้เว็บน่าอยู่, ผู้มีประสบการณ์สร้างบ้าน, บริษัทรับสร้างบ้าน, เจ้าของโครงการ, ร้าน Flagship Store)",
      "Define: สรุปอินไซต์พบว่าแบรนด์วัสดุที่มีชื่อเสียงและการเทียบราคา-คุณภาพช่วยให้ตัดสินใจซื้อได้มั่นใจขึ้น",
      "Design & Test: สร้าง High-Fidelity Wireframe 6 แบบทั้งส่วนรายละเอียดโครงการและการ์ดรายการ แล้วนำไปทดสอบกับผู้ใช้จริง",
      "Deliver: ปรับหมวดหมู่วัสดุและเลย์เอาต์ตาม Feedback พร้อมส่งมอบ Design System ให้ทีม Dev",
    ],
    outcome: [
      "ออกแบบโมเดล B2B2C เชื่อมผู้ซื้อบ้าน เจ้าของโครงการ และแบรนด์วัสดุชั้นนำอย่าง SCG บนแพลตฟอร์ม 9 จังหวัด",
      "แก้ความสับสนในการสแกนข้อมูลด้วยการแยกหมวดหมู่วัสดุตามงานก่อสร้างหลังการทำ Usability Testing",
      "ช่วยให้ทีม Dev นำ Design System (Auto Layout) ไปพัฒนาต่อได้รวดเร็วและเป็นมาตรฐานเดียวกัน",
    ],
  },
  "company-profile-website": {
    category: "พัฒนาเว็บไซต์",
    statusBadge: "ตัวอย่างระบบ",
    type: "เว็บไซต์องค์กรและประกันภัยออนไลน์",
    impact: "ออกแบบและพัฒนาเว็บประกันภัยใหม่ • Next.js & Figma",
    ownership: "UX/UI Designer & Frontend Developer",
    summary:
      "ออกแบบและพัฒนาเว็บไซต์องค์กรและแพลตฟอร์มประกันภัยออนไลน์โฉมใหม่ด้วย Figma, Next.js และ TypeScript",
    description:
      "ออกแบบ UI ใหม่และพัฒนาเว็บไซต์องค์กรสำหรับ iCare Insurance นำเสนอข้อมูลบริษัท งบการเงิน ผลิตภัณฑ์ประกันภัย และช่องทางบริการลูกค้า พัฒนาด้วย Next.js, React, Mantine และ TypeScript รองรับทุกขนาดหน้าจออย่างสมบูรณ์แบบ",
    role: [
      "UX/UI Design (ออกแบบประสบการณ์และหน้าจอ)",
      "Frontend Development (พัฒนาส่วนติดต่อผู้ใช้)",
      "Responsive Layout (จัดเลย์เอาต์รองรับทุกอุปกรณ์)",
    ],
    problem:
      "ลูกค้าต้องการจัดระเบียบเนื้อหาจำนวนมาก ทั้งประวัติองค์กร ผลิตภัณฑ์ประกันภัยหลายประเภท งบการเงินประจำปี และคู่มือการเรียกร้องสินไหม ให้เข้าถึงง่าย น่าเชื่อถือ และค้นหาสะดวก",
    solution: [
      "จัดวาง Navigation แยกผลิตภัณฑ์ประกันภัยกับการกำกับดูแลองค์กรอย่างชัดเจน",
      "กำหนด Typography Hierarchy ให้อ่านง่าย สบายตา และ Responsive ทั้งบนคอมพิวเตอร์และมือถือ",
      "วางจุดติดต่อฝ่ายบริการลูกค้าที่เข้าถึงได้ง่ายจากทุกหน้า",
      "พัฒนาโค้ดระดับ Production ด้วย Next.js และสร้าง Reusable UI Components",
    ],
    process: [
      "วาง Wireframe และออกแบบ Component Styling บน Figma",
      "เขียนโค้ด Frontend ด้วย Next.js และ TypeScript",
      "ปรับแต่ง Responsive Layout และ Deploy ขึ้นสู่ Vercel",
    ],
    outcome: [
      "นำเสนอข้อมูลผลิตภัณฑ์และนโยบายประกันภัยได้อย่างสวยงาม อ่านง่าย และเป็นระเบียบ",
      "สถาปัตยกรรมโค้ดมีระเบียบ พร้อมต่อยอดเชื่อมโยงบริการใหม่ ๆ ในอนาคต",
    ],
    demoNote:
      "ผลงานนี้เป็นงานอ้างอิงที่สร้างขึ้นระหว่างร่วมงานกับ iCare Insurance ไม่ใช่ข้อเสนอเชิงพาณิชย์สาธารณะในปัจจุบัน",
  },
  "whale-services-website": {
    category: "ออกแบบเว็บไซต์",
    statusBadge: "ใช้งานจริง",
    type: "เว็บไซต์แนะนำบริษัท",
    impact: "เว็บไซต์บริษัทลูกค้าใช้งานจริงบน Production",
    ownership: "UX/UI & Visual Designer หลัก",
    summary:
      "ออกแบบและเปิดตัวเว็บไซต์แนะนำบริษัท Whale Services จำกัด ที่ทันสมัย สอดคล้องกับอัตลักษณ์ของแบรนด์",
    description:
      "ออกแบบและเปิดตัวเว็บไซต์ Company Profile สำหรับ บริษัท เวล เซอร์วิสเซส จำกัด มุ่งเน้นการนำเสนอบริการหลักที่ชัดเจน สื่อสารตรงประเด็น และคงอัตลักษณ์ของแบรนด์บนระบบ Deployment เดิมของลูกค้า",
    role: [
      "UX/UI Design (ออกแบบประสบการณ์และหน้าจอ)",
      "Visual Design (ออกแบบกราฟิกและองค์ประกอบศิลป์)",
      "Prototyping (ทำตัวอย่างอินเทอร์แอคทีฟ)",
    ],
    problem:
      "Whale Services ต้องการตัวตนบนโลกออนไลน์ที่น่าเชื่อถือ เพื่อสื่อสารบริการหลักได้อย่างชัดเจนและเชื่อมต่อกับระบบโดเมนเดิม",
    solution: [
      "จัดเลย์เอาต์ทันสมัย สอดคล้องกับ Brand Identity ของบริษัท",
      "แบ่งสัดส่วนเนื้อหาให้อ่านง่ายและสแกนข้อมูลบริการได้อย่างรวดเร็ว",
      "วางโครงสร้างใน Figma ก่อนส่งมอบและขึ้นระบบจริง",
    ],
    process: [
      "ปรับจูนทิศทางแบรนด์และวาง Wireframe ใน Figma",
      "ขัดเกลาเลย์เอาต์และจัดลำดับฟอนต์ให้อ่านง่าย",
      "ทดสอบระบบ Deployment และยืนยันความพร้อมก่อนเปิดตัว",
    ],
    outcome: [
      "ส่งมอบเว็บไซต์องค์กรระดับมืออาชีพตรงตามเวลาที่กำหนด",
      "เสริมสร้างความน่าเชื่อถือให้กับแบรนด์ในการติดต่อจากลูกค้าใหม่",
    ],
  },
  "betask-redesign": {
    category: "UX/UI Case Study",
    statusBadge: "โจทย์ออกแบบ UX/UI",
    type: "แดชบอร์ด B2B SaaS จัดการนัดหมาย & CRM",
    impact:
      "ปรับโฉม SaaS Before → After • รวม Filter จัดตารางและ Bulk Action ให้สะอาดขึ้น",
    ownership:
      "UX/UI Designer (ปรับโครงสร้างข้อมูล, Customer Journey & Redesign หน้าจอ)",
    summary:
      "รีดีไซน์แดชบอร์ดจัดการนัดหมาย B2B ที่รกและซ้ำซ้อน — ยุบช่องค้นหาซ้ำ รวมตัวกรองสถานะพร้อมตัวเลขไว้ในที่เดียว และออกแบบ Customer Journey การจองผ่าน LINE OA ครบวงจร",
    description:
      "โจทย์ UX/UI Redesign สำหรับระบบจัดการนัดหมายและลูกค้า B2B (BeTask Consulting) โดยวิเคราะห์ปัญหาจากหน้าจอเดิมที่เต็มไปด้วยการ์ดสีสันรบกวนสายตา ช่องค้นหาซ้ำซ้อน และปุ่มจัดการสีเขียวซ้ำกันทุกแถว แล้วปรับโครงสร้างตาราง ตัวกรอง เมนู และแผนภาพ Customer Journey ใหม่ทั้งหมด",
    role: [
      "UX/UI Designer (ออกแบบประสบการณ์และหน้าจอ)",
      "Information Architecture (จัดโครงสร้างข้อมูล)",
      "Customer Journey Mapping (ออกแบบเส้นทางผู้ใช้)",
    ],
    problem:
      "หน้าจอเดิมมี Summary Card 5 สีที่ดึงความสนใจเกินจำเป็น ช่องค้นหาซ้ำกัน 2 จุด ปุ่มจัดการสีเขียวเรียงซ้ำทุกแถวในตาราง และขาดการจัดระเบียบตัวกรอง ทำให้พนักงานใช้งานต่อเนื่องแล้วล้าสายตา",
    solution: [
      "รวม Search & Filter เป็นหนึ่งเดียว: ตัดช่องค้นหาซ้ำออก และนำสถานะพร้อมจำนวนรายการไปรวมใน Dropdown ตัวกรองสถานะอย่างเป็นระเบียบ",
      "ลดความรกของตาราง: ยุบปุ่มจัดการซ้ำทุกแถวเป็น Overflow Menu ('...'), จัดรูปแบบเบอร์โทร/วันที่ให้อ่านง่าย และเพิ่มแถบเลือกหลายรายการ (Bulk Action) + Pagination",
      "ปรับ Header & Notification: จัดวางการแจ้งเตือนและเมนูโปรไฟล์ให้กระชับ ไม่แย่งความสนใจจากงานหลัก",
      "ออกแบบ Customer Journey: วางเส้นทางผู้ใช้ตั้งแต่ลูกค้าจองผ่าน LINE OA → ชำระมัดจำ (PromptPay/Omise/Stripe) → แอดมินยืนยัน → ใช้บริการ → ประเมินความพึงพอใจ",
    ],
    process: [
      "ตรวจสอบและวิเคราะห์จุดอ่อนด้าน UX/UI (Heuristic Audit) จากหน้าจอเดิม",
      "วางแผนภาพ Customer Journey ครอบคลุมทั้งฝั่งลูกค้าบน LINE OA และฝั่งแอดมิน",
      "ออกแบบหน้าจอใหม่ใน Figma ครบทั้งสถานะ Filter, Notification Popover และ Profile Menu",
    ],
    outcome: [
      "ลดความรกต่อแถวในตารางลงอย่างเห็นได้ชัด โดยยังคงฟังก์ชันครบ (แก้ไข, หมายเหตุ, ป้ายกำกับ, ลบ) และรองรับการทำงานแบบหลายรายการพร้อมกัน",
      "แสดงให้เห็นทักษะการจัด Information Architecture สำหรับตารางข้อมูล B2B SaaS อย่างชัดเจนในรูปแบบ Before → After",
    ],
  },
  "shipnity-case-study": {
    category: "UX/UI Case Study",
    statusBadge: "โจทย์ออกแบบ UX/UI",
    type: "ระบบจัดการออเดอร์ E-Commerce (Web & Mobile)",
    impact:
      "ออกแบบ Flow ส่งออกพัสดุข้ามแพลตฟอร์ม • สแกน QR + ลายเซ็นขนส่งบนมือถือ",
    ownership:
      "UX/UI Designer (วิเคราะห์ Pain Point, Flow Web/Mobile & Design System)",
    summary:
      "ออกแบบ UX/UI ระบบส่งออกสินค้าไปยังขนส่งและติดตามพัสดุตีกลับสำหรับ Shipnity — ลดการกรอกข้อมูลซ้ำลง Excel ด้วยการสแกน QR เช็กพัสดุและเซ็นรับบนมือถือ",
    description:
      "Case Study ออกแบบฟีเจอร์ 'หน้าส่งออกสินค้าไปยังขนส่ง' และระบบติดตามพัสดุสำหรับแพลตฟอร์มจัดการร้านค้าออนไลน์ Shipnity วิเคราะห์ปัญหาซ่อนเร้น (Hidden Pain Points) ของร้านค้าในการตรวจนับพัสดุก่อนส่งและขาดหลักฐานการรับสินค้าของขนส่ง แล้วออกแบบ Flow ทั้งบน Desktop Web และ Mobile App ให้สอดคล้องกับ CI เดิม",
    role: [
      "UX/UI Designer (ออกแบบประสบการณ์และหน้าจอ)",
      "Product Flow Architect (ออกแบบ Flow ข้ามอุปกรณ์)",
      "Design System (จัดทำ Component & Variant)",
    ],
    problem:
      "ร้านค้าต้องเผชิญกับหน้าตารางออเดอร์เดิมที่มีรายละเอียดรกเกินจำเป็น คำอธิบายสถานะไม่กระชับ ต้องคัดลอกข้อมูลไปกรอกซ้ำใน Excel เพื่อตรวจนับก่อนส่ง และไม่มีหลักฐานยืนยันเมื่อขนส่งมารับพัสดุแล้วสูญหายหรือถูกตีกลับ",
    solution: [
      "ปรับโฉมตารางจัดการออเดอร์: ตัดคอลัมน์และแท็บที่ซ้ำซ้อน ปรับ Microcopy สถานะเป็น 'รอส่ง' และเพิ่มปุ่ม 'ส่งออก' ทั้งรายชิ้นและหลายรายการ",
      "หน้าส่งออก & Guardrail บน Desktop: แสดงสรุปออเดอร์ครบถ้วน พร้อมแจ้งเตือนให้ยืนยันลายเซ็นขนส่งผ่านแอปมือถือเพื่อป้องกันความผิดพลาด",
      "Mobile Flow ปัดซ้าย + สแกน QR + ลายเซ็นขนส่ง: เพิ่มเงาบอกการปัดบนมือถือ สแกน QR Code เทียบเลข Tracking อัตโนมัติ และให้พนักงานขนส่งเซ็นรับพร้อมบันทึกเวลา",
      "ติดตามพัสดุตีกลับในที่เดียว: เพิ่มแถบติดตามสถานะจากขนส่งและสาเหตุการตีกลับแบบย่อ-ขยายได้ในหน้าจัดการออเดอร์",
    ],
    process: [
      "วิเคราะห์ Pain Point จากโจทย์ร้านค้าออนไลน์และระบุปัญหาซ่อนเร้นในขั้นตอนส่งมอบพัสดุ",
      "แยกบทบาทการใช้งานระหว่าง Desktop (เตรียมรายการ) และ Mobile (ตรวจนับหน้างาน + เซ็นรับ)",
      "สร้าง Design System (Component/Variant) และ Interactive Prototype ครบทั้ง Desktop และ Mobile",
    ],
    outcome: [
      "ขจัดความซ้ำซ้อนในการใช้ Excel ด้วยระบบตรวจสอบผ่าน QR Code และหลักฐานลายเซ็นดิจิทัลพร้อม Timestamp",
      "สะท้อนการคิดเชิงผลิตภัณฑ์ B2B ที่เชื่อมโลกหน้าจอกับการทำงานหน้างานคลังสินค้าได้ครบจบ",
    ],
  },
  "steelx-landing": {
    category: "Web Design",
    statusBadge: "งานออกแบบคอนเซปต์",
    type: "เว็บไซต์องค์กร B2B อุตสาหกรรม (Light & Dark)",
    impact: "งานออกแบบสไตล์ Editorial ขาว-ดำ • รองรับทั้ง Light & Dark Theme",
    ownership: "UI & Visual Designer หลัก",
    summary:
      "ออกแบบคอนเซปต์ Landing Page โทนขาว-ดำสไตล์ Editorial สำหรับธุรกิจเหล็กครบวงจรที่มีประสบการณ์กว่า 40 ปี — ครบทั้งธีม Light, Dark และ B&W",
    description:
      "งานออกแบบ UI และ Visual Concept สำหรับ SteelX ผู้จัดจำหน่ายและแปรรูปเหล็กครบวงจรที่ให้บริการครอบคลุม 77 จังหวัดมากว่า 40 ปี มุ่งยกระดับภาพลักษณ์ธุรกิจอุตสาหกรรมดั้งเดิมให้ดูทันสมัย น่าเชื่อถือ และแตกต่างด้วย Typography ขนาดใหญ่และการจัดองค์ประกอบแบบ Editorial พร้อมธีม Light, Dark และ B&W",
    role: [
      "UI Designer (ออกแบบส่วนติดต่อผู้ใช้)",
      "Visual Designer (ออกแบบองค์ประกอบภาพและธีม)",
      "Brand Concept (วางทิศทางภาพลักษณ์เว็บ)",
    ],
    problem:
      "เว็บไซต์ในกลุ่มอุตสาหกรรมและวัสดุก่อสร้างมักดูล้าสมัยและอัดแน่นด้วยตัวอักษร จนไม่สามารถสื่อสารประสบการณ์กว่า 40 ปีและศักยภาพการให้บริการระดับประเทศได้อย่างน่าเชื่อถือ",
    solution: [
      "Editorial Monochrome System: ใช้ Typography แบบ Outline ขนาดใหญ่คู่กับภาพถ่ายขาว-ดำคอนทราสต์สูงเพื่อสื่อถึงความแข็งแกร่งและแม่นยำ",
      "โครงสร้าง B2B ครบถ้วน: จัดลำดับเนื้อหาตั้งแต่ Hero, ประวัติ 40 ปี (About), หมวดผลิตภัณฑ์เหล็ก, บริการแปรรูปเบื้องต้น และแผนที่ติดต่อ",
      "Multi-Theme Concept: ออกแบบหน้าเว็บสมบูรณ์ทั้งเวอร์ชัน Light, Dark และ Black & White ใน Figma",
    ],
    process: [
      "กำหนดทิศทาง Visual และคู่สีขาว-ดำให้แตกต่างจากเว็บไซต์อุตสาหกรรมทั่วไป",
      "ออกแบบเลย์เอาต์ Desktop ฉบับเต็มในธีม Light, Dark และ B&W",
      "จัดทำ Presentation Mockup สำหรับนำเสนอผลงาน",
    ],
    outcome: [
      "เพิ่มความหลากหลายของสไตล์งานดีไซน์ในพอร์ตโฟลิโอ นอกเหนือจากงานองค์กรโทนสีฟ้าและระบบ Backoffice",
      "ได้เลย์เอาต์ Landing Page ที่สื่อสารความน่าเชื่อถือและขอบเขตการให้บริการ 77 จังหวัดได้ตั้งแต่แรกเห็น",
    ],
  },
};

export const EXPERIENCES_TH: Record<string, Partial<JobExperience>> = {
  baac: {
    role: "Software Developer (นักพัฒนาซอฟต์แวร์)",
    description:
      "พัฒนาเว็บและแอปพลิเคชันมือถือภายใน ธ.ก.ส. ได้แก่ แอปพลิเคชันมือถือ Astaffs และระบบขอใช้ข้อมูล HRDS",
    achievements: [
      "BAAC Astaffs (UX/UI & Flutter Frontend): ออกแบบ UX/UI แอปพลิเคชัน HR บนมือถือใหม่ทั้งหมดใน Figma และพัฒนาฝั่ง Flutter/Dart ใหม่สำหรับพนักงานกว่า 20,000 คนทั่วประเทศ",
      "BAAC Astaffs (.NET Core Microservices): พัฒนาและทดสอบ Backend Microservices ด้วย C# .NET Core พร้อมระบบ GitLab CI/CD และ Docker ขึ้นสู่ Harbor registry เพื่อทดแทนระบบ .NET Framework Monolith เดิม โดยเตรียมสลับขึ้นระบบจริงอย่างรอบคอบตามสถาปัตยกรรมการลงเวลาประจำวัน",
      "HRDS (เจ้าของระบบ 100%): ออกแบบ UX/UI และพัฒนาเว็บพอร์ทัลบริการข้อมูล HR ทั้ง Frontend (Next.js/TypeScript) และ Backend (C# .NET Core, SQL Server, MinIO, iAuthenX SSO, SAP HR Sync) จนผ่านการอนุมัติจากคณะกรรมการ CAB แล้ว",
    ],
    stackCaption:
      "เทคโนโลยีที่ใช้ในการพัฒนาแอปพลิเคชันมือถือ Astaffs และเว็บพอร์ทัล HRDS",
  },
  fastwork: {
    role: "Independent UX/UI Designer & Web Developer",
    description:
      "รับออกแบบ UX/UI และพัฒนาเว็บไซต์อิสระสำหรับลูกค้า SME และสตาร์ทอัพควบคู่กับงานประจำ — ดูแลตั้งแต่เก็บความต้องการ ทำ Prototype จนถึงส่งมอบงานผ่าน Fastwork และงานตรง",
    achievements: [
      "เว็บเช็กสถานะ Pre-order แบบ Self-Service: พัฒนาเว็บแอปที่เชื่อมต่อกับ Google Sheets เดิมของร้านค้า ให้ลูกค้าค้นหาสถานะพัสดุด้วยบัญชีโซเชียลของตัวเองได้ทันที ลดภาระตอบแชทซ้ำซ้อนโดยไม่ต้องเปลี่ยนระบบหลังบ้านของร้าน",
      "เว็บแอปธุรกิจและ Landing Page: ออกแบบระบบติดตามค่าใช้จ่ายภายในองค์กร (Expense Tracker), Flow ตลาดซื้อขายของมือสอง, เว็บไซต์แนะนำบริษัท และ Landing Page ประกันรถยนต์",
      "ที่ปรึกษา UX/UI และออกแบบครบวงจร: ให้คำปรึกษาด้าน UX/UI และส่งมอบ Wireframe, UI High-fidelity และ Interactive Prototype ใน Figma สำหรับธุรกิจ SME และสตาร์ทอัพ",
      "เผยแพร่แอปมือถือ PWA: จัดการด้านเทคนิคเพื่อนำ Progressive Web App (PWA) ชื่อ 'TipBox (TipBoxMe)' ขึ้นเผยแพร่บน Google Play Console ผ่าน Trusted Web Activity และ Asset links",
    ],
    stackCaption:
      "เครื่องมือที่ใช้ในการให้คำปรึกษา UX/UI พัฒนาเว็บแอปที่ตอบโจทย์จริง และติดตั้ง PWA บนมือถือ",
  },
  "icare-insurance": {
    role: "Front-End Developer (นักพัฒนาส่วนติดต่อผู้ใช้)",
    description:
      "พัฒนาส่วนหน้าบ้าน (Front-End) และออกแบบ UI สำหรับเว็บไซต์องค์กร นามบัตรดิจิทัล และระบบภายใน",
    achievements: [
      "Corporate Website: ออกแบบใหม่และเขียนโค้ดเว็บไซต์องค์กรและแพลตฟอร์มประกันภัยออนไลน์ด้วย Figma, Next.js และ TypeScript",
      "iCard: พัฒนานามบัตรดิจิทัลบนเว็บ รองรับการสแกน QR Code และผูกกับบัตร NFC จริง",
      "Backend CMS: ดูแลและปรับปรุงระบบ CMS จัดการการขายประกันภัยด้วย TypeScript และ Hono",
      "Internal Systems & LINE OA: ออกแบบ UI และขั้นตอนการทำงานสำหรับระบบเอกสารภายในและ LINE OA",
    ],
    stackCaption:
      "เทคโนโลยี Next.js, TypeScript, React และ Figma ที่ใช้พัฒนาผลิตภัณฑ์ประกันภัยและระบบภายใน",
  },
  nayoo: {
    role: "UX/UI Designer (Intern & Co-Op)",
    description:
      "ศึกษาพฤติกรรมผู้บริโภค สัมภาษณ์ผู้ใช้งาน และสร้าง Design System บน Figma สำหรับสตาร์ทอัพเทคโนโลยีอสังหาริมทรัพย์",
    achievements: [
      "User Research: ดำเนินการสัมภาษณ์ผู้ใช้โดยตรง ทำ A/B Testing และวิจัยพฤติกรรมเพื่อออกแบบฟีเจอร์สำหรับสตาร์ทอัพ",
      "Business Alignment: ทำงานร่วมกับ CEO และทีมธุรกิจเพื่อให้ออกแบบตอบโจทย์เป้าหมายทางธุรกิจ",
      "Component Library: สร้าง UI Components และ Prototype ใน Figma โดยใช้ Auto Layout เพื่อให้ทีม Dev นำไปพัฒนาต่อได้รวดเร็ว",
    ],
    stackCaption:
      "Figma, การสัมภาษณ์ผู้ใช้ และการทำ Prototype เพื่อการออกแบบฟีเจอร์ของสตาร์ทอัพ",
  },
};

export function getLocalizedPersonalInfo(lang: Language) {
  return lang === "th" ? PERSONAL_INFO_TH : PERSONAL_INFO;
}

export function getLocalizedProjects(lang: Language): Project[] {
  if (lang === "en") return PROJECTS;
  return PROJECTS.map((p) => {
    const override = PROJECTS_TH[p.slug];
    if (!override) return p;
    return { ...p, ...override };
  });
}

export function getLocalizedProject(
  slug: string,
  lang: Language
): Project | undefined {
  const p = PROJECTS.find((item) => item.slug === slug);
  if (!p) return undefined;
  if (lang === "en") return p;
  const override = PROJECTS_TH[slug];
  return override ? { ...p, ...override } : p;
}

export function getLocalizedExperiences(lang: Language): JobExperience[] {
  if (lang === "en") return EXPERIENCES;
  return EXPERIENCES.map((e) => {
    const override = EXPERIENCES_TH[e.slug];
    if (!override) return e;
    return { ...e, ...override };
  });
}

export function getLocalizedExperience(
  slug: string,
  lang: Language
): JobExperience | undefined {
  const e = EXPERIENCES.find((item) => item.slug === slug);
  if (!e) return undefined;
  if (lang === "en") return e;
  const override = EXPERIENCES_TH[slug];
  return override ? { ...e, ...override } : e;
}
