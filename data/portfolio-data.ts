import { Project, JobExperience, SkillCategory, Testimonial } from "@/lib/types";

export const PERSONAL_INFO = {
  name: "Natthapong Thaboran",
  nickname: "Ton",
  role: "Software Developer & UX/UI Designer",
  company: "BAAC",
  location: "Bangkok, Thailand",
  country: "Thailand",
  countryFlag: "🇹🇭",
  nationality: "Thai",
  phone: "+6663-397-7863",
  email: "natthapong.nth@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/12ECYqCXwx4SPjoqO_mcFD_I3QUcQPxiX/view?usp=drive_link",
  fastworkUrl: "https://fastwork.co/user/natnth",
  fastworkByobUrl:
    "https://fastwork.co/byob/GENecAHQGU?openExternalBrowser=1&source=byob",
  linkedinUrl: "https://www.linkedin.com/in/natthapong-t-8938b2313",
  githubUrl: "https://github.com/natthapong-t",
  avatar: "/me.jpg",
  headlinePrefix: "Designing & building",
  headlineAccent: "products for real users.",
  shortBio:
    "Software Developer & UX/UI Designer turning complex business workflows into clean, production-ready web and mobile apps — from Figma prototypes and user research to Next.js, Flutter, and .NET Core.",
  education: {
    school: "Khon Kaen University",
    location: "Khon Kaen, Thailand",
    degree: "Bachelor of Science in Computer Science",
    period: "2019 – 2023",
    logo: "/school-logo/kku.jpg",
  },
  certifications: [
    {
      title: "Foundations of User Experience (UX) Design",
      issuer: "Google (Coursera)",
      date: "Feb 2023",
      verifyUrl: "https://coursera.org/verify/WFVTSXH55CL6",
    },
  ],
  stats: [
    { value: "20,000+", label: "Enterprise Users Served", highlight: true },
    { value: "16", label: "Verified Client Orders", highlight: false },
  ],
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "whale-services",
    author: "Whale Services",
    roleEn: "2× Repeat Client • Company Profile Website",
    roleTh: "ลูกค้าจ้างซ้ำ 2 ครั้ง • เว็บไซต์องค์กร",
    rating: 5.0,
    dateEn: "Jan 2026",
    dateTh: "ม.ค. 2569",
    quoteTh: "ดีมากค่ะ จ้างซ้ำครั้งที่ 2 แล้ว ขอบคุณมากนะคะ :)",
    quoteEn:
      "Great work — already my 2nd time hiring! Thank you so much :)",
    projectSlug: "whale-services-website",
    sourceUrl: "https://fastwork.co/user/natnth",
  },
  {
    id: "stevejim-tipboxme",
    author: "Stevejim",
    roleEn: "TipBoxMe • UX/UI Advisory & Mobile PWA",
    roleTh: "TipBoxMe • ที่ปรึกษา UX/UI & แอปมือถือ PWA",
    rating: 5.0,
    dateEn: "Apr 2026",
    dateTh: "เม.ย. 2569",
    quoteTh:
      "ติดตามงานดีมากๆครับ อธิบายงานเข้าใจละเอียดและช่วยเหลือแก้ไขปรับปรุงได้ดีมากๆ ขอแนะนำจ้างงานได้เลยครับชัวร์",
    quoteEn:
      "Great follow-through — explains everything clearly in detail and is very helpful with revisions and improvements. Definitely recommend hiring!",
    sourceUrl: "https://fastwork.co/user/natnth",
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "baac-astaffs",
    featured: true,
    title: "BAAC Astaffs",
    category: "Mobile Application",
    type: "Enterprise Mobile App",
    statusBadge: "Live",
    impact: "20,000+ bank staff • Full UX/UI redesign",
    ownership:
      "Sole UX/UI Redesign & Flutter Frontend • Leading .NET Core Microservices Migration",
    summary:
      "Redesigned the entire UX/UI and rebuilt the Flutter frontend for BAAC's HR mobile app (20,000+ staff); currently migrating its legacy .NET Framework monolith backend to .NET Core microservices.",
    description:
      "Enterprise mobile HR application for BAAC bank employees nationwide (20,000+ staff), covering leave requests, daily attendance tracking, internal announcements, and approval workflows. Took over an existing app with outdated UX/UI and an unmaintained .NET Framework monolith backend—redesigned the full experience in Figma, rebuilt the Flutter/Dart frontend to match, and architected new C# .NET Core microservices (deployed via GitLab CI/CD and Docker to Harbor) currently tested with the app ahead of careful production cutover around daily attendance operations.",
    role: [
      "UX/UI Designer",
      "Flutter Mobile Developer",
      "Backend Developer (.NET Core)",
    ],
    tags: [
      "Flutter",
      "Dart",
      "C#",
      ".NET Core",
      "GitLab CI/CD",
      "Docker",
      "Harbor",
      "Figma",
    ],
    links: [
      {
        name: "Google Play Store",
        icon: "Globe",
        href: "https://play.google.com/store/apps/details?id=tech.baac.hrit.baacastaffs&hl=th",
      },
    ],
    image: "/project-thumbnail/astaffs.jpg",
    gallery: ["/project-thumbnail/astaffs.jpg"],
    problem:
      "The existing HR mobile app used by 20,000+ employees suffered from an outdated UX/UI and relied on a legacy monolithic .NET Framework backend that had been unmaintained for years, slowing down daily HR tasks and blocking future feature updates.",
    solution: [
      "Redesigned the end-to-end UX/UI in Figma for clarity and faster daily HR workflows",
      "Implemented the redesigned cross-platform mobile frontend in Flutter & Dart",
      "Built new C# .NET Core microservices to replace the unmaintained .NET Framework monolith",
      "Automated build & deployment pipelines with GitLab CI/CD and Docker to internal Harbor registry",
    ],
    process: [
      "UX audit of legacy app flows & complete Figma redesign",
      "Flutter frontend rebuild & integration testing against new APIs",
      "C# .NET Core microservices migration & CI/CD containerization to Harbor",
      "Staged cutover planning around mission-critical daily employee clock-in/attendance architecture",
    ],
    outcome: [
      "Redesigned Flutter app live in production serving 20,000+ bank staff nationwide",
      "New .NET Core microservices tested and validated with the app, staged for safe migration from the legacy monolith without disrupting daily clock-ins",
    ],
    isDemo: false,
  },
  {
    slug: "hrds-portal",
    featured: true,
    title: "BAAC HRDS",
    category: "Web Development",
    type: "Enterprise Data Service & Governance",
    statusBadge: "CAB Approved",
    impact: "100% End-to-End Owned • Paperless PDPA Workflow",
    ownership:
      "100% Sole Owner (UX/UI, Frontend, Backend, DB & Integration)",
    summary:
      "Enterprise HR data service and governance portal for BAAC, featuring a self-service data catalog, multi-tier approval workflows, SAP HR sync, and PDPA data destruction tracking.",
    description:
      "HR Data Service (HRDS) is BAAC's enterprise platform for requesting, approving, and delivering confidential human resource datasets. Designed to enforce strict data governance and PDPA compliance, the system streamlines the complete data lifecycle: self-service data catalog discovery, multi-step requisition wizards with purpose declaration, hierarchical role-based approvals (Supervisor, Department Head, and HRIS Admin), secure delivery via MinIO object storage, and automated data retention and destruction tracking.",
    role: [
      "Full-Stack Developer",
      "Backend Architect",
      "UX/UI Designer",
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "C#",
      ".NET Core",
      "SQL Server",
      "MinIO",
      "Tailwind CSS",
      "PDPA",
      "SAP HR Sync",
      "iAuthenX SSO",
    ],
    links: [],
    image: "/project-thumbnail/hrds.png",
    gallery: [
      "/project-gallery/hrds/1-landing.png",
      "/project-gallery/hrds/2-dashboard.png",
    ],
    problem:
      "Requests for confidential employee records across bank branches and departments previously relied on manual paper forms and ad-hoc emails. This lacked clear auditability, had no centralized catalog of available data assets, and created compliance risks under PDPA with no automated tracking for mandatory data disposal when usage ended.",
    solution: [
      "Data Catalog: Self-service catalog classifying datasets into General vs. PDPA Personal Data with mandatory RoPA documentation requirements.",
      "Multi-Tier Approval Workflow: Configured hierarchical authorization routing across supervisor endorsement, department head approval, and HRIS admin review.",
      "Secure Delivery & MinIO Storage: Secured report delivery through encrypted MinIO object storage with time-limited signed download URLs.",
      "Data Destruction Lifecycle: Built automated retention tracking and confirmation workflows to verify disposal of expired data in compliance with PDPA.",
      "Enterprise Integration: Integrated with BAAC's central iAuthenX SSO and built synchronization pipelines with SAP HR raw employee master data.",
    ],
    process: [
      "Requirement discovery with HR leadership and PDPA compliance officers",
      "UX/UI design in Figma with responsive enterprise dashboards and multi-step request wizards",
      "Database schema architecture in SQL Server using Entity Framework Core",
      "Backend RESTful API implementation in C# .NET Core with JWT authorization and MinIO SDK",
      "Frontend development in Next.js 16 (App Router), TypeScript, and Tailwind CSS",
    ],
    outcome: [
      "Owned 100% end-to-end from UX/UI and database design to full-stack implementation and enterprise SSO/SAP integration",
      "Successfully passed BAAC's Change Advisory Board (CAB) review and prepared for production rollout",
      "Designed to replace manual paper-based HR data requests with a traceable, PDPA-compliant digital workflow for 20,000+ bank employees",
    ],
    isDemo: false,
  },
  {
    slug: "nayoo-wasadudee",
    featured: true,
    title: "NaYoo — Wasadu-Dee",
    category: "UX/UI Case Study",
    type: "B2B2C Real Estate Feature & UX Research",
    statusBadge: "Live",
    impact:
      "B2B2C real estate feature • 5 user groups researched & 6 wireframe variants tested",
    ownership:
      "UX/UI Designer (Research, Wireframing, Testing & Final UI) @ NaYoo",
    summary:
      "Designed the 'Wasadu-Dee' material transparency feature on NaYoo's real estate platform across 9 provinces—backed by interviews with 5 stakeholder groups and 6 tested wireframe variants.",
    description:
      "Led the UX research and UI design for 'Wasadu-Dee' on NaYoo, a regional real estate marketplace operating across 9 provinces with partners such as SCG and local property developers. Designed to help homebuyers compare build quality beyond room counts and prices while enabling building-material brands to connect with housing developers in a B2B2C model.",
    role: [
      "UX Researcher",
      "UX/UI Designer",
      "Design System Contributor",
    ],
    tags: [
      "Figma",
      "UX Research",
      "Usability Testing",
      "Design System",
      "B2B2C",
      "Wireframing",
    ],
    links: [],
    image: "/project-thumbnail/nayoo-wasadudee.png",
    gallery: [
      "/project-gallery/nayoo/1-wireframes-section.png",
      "/project-gallery/nayoo/2-wireframes-cards.png",
      "/project-gallery/nayoo/3-ui-detail.png",
      "/project-gallery/nayoo/4-ui-listing.png",
      "/project-gallery/nayoo/5-design-system.png",
      "/project-gallery/nayoo/6-line-oa.png",
    ],
    problem:
      "Homebuyers comparing similarly priced properties in the same location lacked transparent, trustworthy information about construction materials and brands—making confident purchase comparisons difficult while limiting material suppliers' visibility on the platform.",
    solution: [
      "Material Breakdown Module: Designed a dedicated section inside property detail pages showing illustrated parts (roof, walls, foundation) alongside verified material brands and specifications.",
      "Categorized Construction Groups: Organized materials by construction discipline (Structural, Architectural, Sanitary) based on user testing feedback rather than flat unsorted lists.",
      "Scannable Listing Card Badges: Iterated property listing cards to surface 'Wasadu-Dee' quality badges with top-down visual hierarchy.",
      "Design System & LINE OA Integration: Built reusable Figma Auto Layout components and companion LINE OA agent interfaces to keep cross-channel experiences consistent.",
    ],
    process: [
      "Discover: Interviewed 5 groups—past NaYoo users, homebuilding experts, contractors, developers, and innovation flagship store teams.",
      "Define: Synthesized research showing brand-named materials increased buyer confidence when comparing comparable homes.",
      "Design & Test: Created 6 high-fidelity wireframe variants for both detail sections and listing cards, then ran user feedback interviews.",
      "Deliver: Finalized categorized UI layouts, quality badge hierarchy, and Figma component specs for engineering handoff.",
    ],
    outcome: [
      "Validated a clear B2B2C workflow connecting homebuyers, property developers, and verified material brands like SCG across 9 provinces",
      "Eliminated navigation confusion by restructuring material specs into construction categories after wireframe testing",
      "Accelerated developer handoff with standardized Figma Auto Layout design system components",
    ],
    isDemo: false,
  },
  {
    slug: "company-profile-website",
    featured: true,
    title: "iCare Insurance",
    category: "Web Development",
    type: "Company Profile Website",
    statusBadge: "Live Demo",
    impact: "Corporate & insurance platform redesign • Next.js & Figma",
    ownership: "UX/UI Designer & Frontend Developer",
    summary:
      "Modern corporate website and online insurance platform redesigned and coded using Figma, Next.js, and TypeScript.",
    description:
      "Redesigned and developed a modern corporate website and online insurance platform for iCare Insurance. Featuring company overview, financial statements, insurance products, and customer support services. Built with Next.js, React, Mantine, and TypeScript with responsive layout and clean typography.",
    role: [
      "UX/UI Design",
      "Frontend Development",
      "Responsive Layout",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "React",
      "Mantine",
      "Figma",
      "Vercel",
    ],
    links: [
      {
        name: "Live Demo",
        icon: "Globe",
        href: "https://corporate-website-demo.vercel.app/",
      },
      {
        name: "Figma Design",
        icon: "Figma",
        href: "https://www.figma.com/design/dkDXSLaJ89IVuw517sbyfr/-DRAFT--iCare-Insurance?node-id=113-398&t=4GBUnDg5IaeQkgn3-1",
      },
    ],
    image: "/project-thumbnail/company-website.jpg",
    galleryLayout: "vertical",
    gallery: [
      "/project-gallery/ici/Slice 1.jpg",
      "/project-gallery/ici/Slice 2.jpg",
      "/project-gallery/ici/Slice 3.jpg",
      "/project-gallery/ici/Slice 4.jpg",
      "/project-gallery/ici/Slice 5.jpg",
      "/project-gallery/ici/Slice 6.jpg",
      "/project-gallery/ici/Slice 7.jpg",
    ],
    problem:
      "The client needed to organize extensive content — corporate profile, multi-tier insurance products, annual financial reports, and claim guidelines — into an approachable, credible web experience.",
    solution: [
      "Top-level navigation separating business products from corporate governance",
      "Consistent typography hierarchy and responsive layout across desktop & mobile",
      "Direct customer support touchpoints across all pages",
      "Production-ready Next.js frontend with reusable UI components",
    ],
    process: [
      "Figma wireframes & component styling",
      "Frontend implementation using Next.js & TypeScript",
      "Responsive optimization & Vercel deployment",
    ],
    outcome: [
      "Delivered clean, accessible presentation of insurance products and policies",
      "Production-ready code architecture ready for future service integrations",
    ],
    isDemo: true,
    demoNote:
      "This is a portfolio reference built during my time at iCare Insurance. It does not represent an active public commercial offering.",
  },
  {
    slug: "whale-services-website",
    featured: false,
    title: "Whale Services",
    category: "Web Design",
    type: "Company Profile Website",
    statusBadge: "Live",
    impact: "Client company website live in production",
    ownership: "Sole UX/UI & Visual Designer",
    summary:
      "Clean, modern company profile website for Whale Services Co., Ltd., matching corporate branding and deployment setup.",
    description:
      "Designed and launched a company profile website for Whale Services Co., Ltd. The project focused on clean service presentation and brand consistency within the client's existing deployment infrastructure.",
    role: [
      "UX/UI Design",
      "Visual Design",
      "Prototyping",
    ],
    tags: [
      "Figma",
      "Brand Identity",
      "Web Design",
      "Responsive Design",
    ],
    links: [
      {
        name: "Live Website",
        icon: "Globe",
        href: "https://whale.services/",
      },
      {
        name: "Figma Prototype",
        icon: "Figma",
        href: "https://www.figma.com/design/OTNRCtR5JQcDuIyjt0dXNE/Whale-Service?node-id=0-1&t=zNEidpB4Sa7OyIBA-1",
      },
    ],
    image: "/project-thumbnail/whale-services.jpg",
    galleryLayout: "vertical",
    gallery: [
      "/project-gallery/whale-services/Slice 1.jpg",
      "/project-gallery/whale-services/Slice 2.jpg",
      "/project-gallery/whale-services/Slice 3.jpg",
      "/project-gallery/whale-services/Slice 4.jpg",
      "/project-gallery/whale-services/Slice 5.jpg",
      "/project-gallery/whale-services/Slice 6.jpg",
    ],
    problem:
      "Whale Services required a credible online presence that communicated their core service offerings clearly while adhering to their existing domain setup.",
    solution: [
      "Modern layout aligned with the company's brand identity",
      "Scannable service sections highlighting key offerings",
      "Wireframed in Figma first, then finalized for client deployment",
    ],
    process: [
      "Brand alignment and Figma wireframing",
      "Layout and typographic refinements",
      "Deployment and launch verification",
    ],
    outcome: [
      "Delivered a professional corporate web presence on time",
      "Improved brand credibility for customer inquiries",
    ],
    isDemo: false,
  },
  {
    slug: "betask-redesign",
    featured: false,
    title: "BeTask Dashboard Redesign",
    category: "UX/UI Case Study",
    type: "B2B SaaS Appointment & CRM Dashboard",
    statusBadge: "Design Challenge",
    impact:
      "Before → After SaaS UX overhaul • Unified filters, bulk actions & cleaner tables",
    ownership:
      "Solo UX/UI Designer (Information Architecture, Customer Journey & UI Redesign)",
    summary:
      "Redesigned a cluttered B2B appointment management dashboard—eliminating duplicate search bars, unifying status filters with live counts, and mapping the end-to-end LINE OA customer booking journey.",
    description:
      "A comprehensive UX/UI redesign challenge for BeTask Consulting's B2B appointment and salon CRM dashboard. Audited the legacy interface for visual noise, redundant controls, and poor scannability, then restructured the table, filtering system, navigation, and end-to-end LINE OA customer journey.",
    role: [
      "UX/UI Designer",
      "Information Architecture",
      "Customer Journey Mapping",
    ],
    tags: [
      "Figma",
      "UX Redesign",
      "Information Architecture",
      "B2B SaaS",
      "Design System",
    ],
    links: [],
    image: "/project-thumbnail/betask.png",
    gallery: [
      "/project-gallery/betask/1-before.jpg",
      "/project-gallery/betask/2-after-filter.png",
      "/project-gallery/betask/3-after-notif.png",
      "/project-gallery/betask/4-after-profile.png",
      "/project-gallery/betask/5-customer-journey.png",
    ],
    problem:
      "The legacy dashboard suffered from five noisy multi-colored summary cards, two competing search inputs, repetitive bright-green action buttons on every table row, and an unclear filtering flow that caused high visual fatigue for daily staff.",
    solution: [
      "Unified Search & Filtering: Removed duplicate search bars and merged appointment status counts directly into a clean Status Filter dropdown.",
      "Decluttered Data Table: Consolidated repetitive per-row action buttons into a crisp overflow menu ('...'), formatted phone/date columns clearly, and added bulk-selection controls with pagination.",
      "Refined Header & Navigation: Streamlined top-bar notifications, profile dropdowns, and billing banners so core appointment tasks stay front and center.",
      "End-to-End Customer Journey: Mapped the complete LINE OA booking → PromptPay/Omise/Stripe deposit → staff confirmation → visit → review loop.",
    ],
    process: [
      "Heuristic audit of the legacy dashboard screenshots to isolate visual clutter and duplicate controls",
      "Customer journey mapping across LINE OA, payment gateways, and admin backoffice touchpoints",
      "High-fidelity UI redesign of table states, filter dropdowns, notifications, and profile menus in Figma",
    ],
    outcome: [
      "Dramatically reduced visual clutter per row while preserving all management actions (Edit, Notes, Tags, Delete) and bulk workflows",
      "Created a clear Before → After transformation demonstrating B2B SaaS table usability and information hierarchy",
    ],
    isDemo: false,
  },
  {
    slug: "shipnity-case-study",
    featured: false,
    title: "Shipnity Fulfillment Flow",
    category: "UX/UI Case Study",
    type: "E-Commerce Order Management (Web & Mobile)",
    statusBadge: "Design Challenge",
    impact:
      "Cross-platform dispatch & courier handoff UX • QR scan + mobile e-signature",
    ownership:
      "Solo UX/UI Designer (Pain-Point Audit, Web & Mobile Flow, Design System)",
    summary:
      "Designed a cross-platform courier dispatch & return-tracking flow for Shipnity—eliminating manual Excel checks via mobile QR parcel scanning and courier e-signature handoff.",
    description:
      "A UX/UI case study tackling warehouse-to-courier parcel handoff inside Shipnity's multi-channel e-commerce OMS. Identified hidden operational pain points where merchants manually re-entered orders into Excel and lacked proof of courier pickup, then designed a cohesive Desktop + Mobile fulfillment workflow.",
    role: [
      "UX/UI Designer",
      "Product Flow Architect",
      "Design System",
    ],
    tags: [
      "Figma",
      "Design System",
      "Mobile & Web UX",
      "User Flow",
      "Prototyping",
    ],
    links: [],
    image: "/project-thumbnail/shipnity.png",
    gallery: [
      "/project-gallery/shipnity/1-before-comparison.png",
      "/project-gallery/shipnity/2-web-orders.png",
      "/project-gallery/shipnity/3-web-export-modal.png",
      "/project-gallery/shipnity/4-mobile-screens.png",
      "/project-gallery/shipnity/5-mobile-signature.png",
      "/project-gallery/shipnity/6-tracking-return.png",
    ],
    problem:
      "Merchants struggled with noisy legacy order tables, inconsistent status microcopy, manual Excel reconciliation before handing boxes to couriers, and no digital proof of pickup when disputes or lost parcels occurred.",
    solution: [
      "Legacy Table & Microcopy Audit: Removed redundant thumbnails/tabs and simplified status labels into scannable states aligned with Shipnity's CI.",
      "Desktop Dispatch Summary & Guardrail: Added single/bulk 'Export to Courier' actions and a clear modal preventing signature capture on desktop while guiding staff to mobile.",
      "Mobile Swipe, QR Scan & Courier E-Signature: Designed swipe-to-dispatch cards with subtle edge-shadow affordance, QR parcel scanning against tracking numbers, and courier signature capture with timestamp.",
      "Collapsible Return-Parcel Tracking: Embedded live courier tracking and return-reason alerts directly inside the order management drawer.",
    ],
    process: [
      "Operational pain-point & hidden friction discovery across merchant dispatch workflows",
      "Cross-platform user flow mapping separating desktop preparation from mobile handoff verification",
      "Component/variant design system & interactive Figma prototypes for both Desktop Web and Mobile App",
    ],
    outcome: [
      "Eliminated duplicate Excel entry by unifying parcel check-off, courier driver info, and timestamped digital signatures in one flow",
      "Demonstrated end-to-end B2B product thinking spanning desktop operations, mobile physical-world scanning, and exception handling",
    ],
    isDemo: false,
  },
  {
    slug: "steelx-landing",
    featured: false,
    title: "SteelX Industrial Web",
    category: "Web Design",
    type: "B2B Corporate Landing Page (Light & Dark)",
    statusBadge: "Design Concept",
    impact: "High-contrast editorial B2B brand concept • Light & Dark themes",
    ownership: "Solo UI & Visual Designer",
    summary:
      "High-contrast monochrome B2B landing page concept for a 40-year nationwide steel supplier—featuring editorial typography, product/service showcases, and Light & Dark theme systems.",
    description:
      "A visual and UI design concept for SteelX, an industrial steel distributor serving construction and manufacturing clients across all 77 provinces of Thailand for over 40 years. Crafted to elevate a traditional industrial brand with bold monochrome typography, structured product/processing sections, and adaptable Light, Dark, and B&W design variations.",
    role: [
      "UI Designer",
      "Visual Designer",
      "Brand Concept",
    ],
    tags: [
      "Figma",
      "Web Design",
      "Brand Identity",
      "Responsive Design",
    ],
    links: [],
    image: "/project-thumbnail/steelx.png",
    gallery: [
      "/project-gallery/steelx/1-showcase.png",
      "/project-gallery/steelx/2-desktop-light.png",
    ],
    problem:
      "Traditional industrial and construction material suppliers often rely on dated, text-heavy websites that fail to communicate 40+ years of scale, processing capabilities, and nationwide reliability.",
    solution: [
      "Editorial Monochrome Visual System: Paired oversized outline display typography with high-contrast black-and-white imagery to convey industrial precision.",
      "Structured B2B Narrative: Organized the single-page flow cleanly across Hero, 40-Year Heritage (About), Steel Product Lines, Custom Processing Services, and Map/Contact.",
      "Multi-Theme Variants: Delivered complete Light, Dark, and Black-and-White desktop variations in Figma.",
    ],
    process: [
      "Brand positioning & industrial visual direction exploration",
      "Full-length desktop layout composition in Light, Dark, and B&W themes",
      "Presentation mockup assembly for client showcase",
    ],
    outcome: [
      "Expanded visual design range into bold editorial monochrome alongside enterprise SaaS and banking interfaces",
      "Ready-to-develop landing page layout communicating nationwide 77-province coverage and B2B credibility at a glance",
    ],
    isDemo: false,
  },
];

export const EXPERIENCES: JobExperience[] = [
  {
    slug: "baac",
    company: "BAAC",
    role: "Software Developer",
    jobType: "Full-time",
    date: "June, 2025 — Present",
    location: "Bangkok, Thailand",
    image: "/company-logo/baac.jpg",
    isCurrent: true,
    projectsCount: "02",
    description:
      "Developing internal web and mobile applications at BAAC, including the Astaffs mobile HR app and HRDS request portal.",
    achievements: [
      "BAAC Astaffs (UX/UI & Flutter Frontend): Redesigned the outdated HR mobile app UX/UI in Figma and rebuilt the Flutter/Dart frontend for 20,000+ bank employees nationwide.",
      "BAAC Astaffs (.NET Core Microservices Migration): Architected and tested replacement C# .NET Core microservices (with GitLab CI/CD and Docker to Harbor) to succeed the unmaintained .NET Framework monolith, carefully staged around daily attendance architecture.",
      "HRDS (100% Owned Enterprise Product): Designed and built the full-stack HR Data Service portal (Next.js, TypeScript, C# .NET Core, SQL Server, MinIO, iAuthenX SSO, SAP HR Sync) from scratch — passed CAB approval ahead of production rollout.",
    ],
    metrics: [{ value: "20,000+", label: "EMPLOYEES SERVED" }],
    skills: [
      "Flutter",
      "Dart",
      "C#",
      ".NET Core",
      "Next.js",
      "TypeScript",
      "SQL Server",
      "MinIO",
      "GitLab CI/CD",
      "Docker",
    ],
    stackCaption:
      "Technologies used for Astaffs mobile app and HRDS web portal.",
  },
  {
    slug: "fastwork",
    company: "Fastwork",
    role: "Independent UX/UI Designer & Web Developer",
    jobType: "Freelance",
    date: "Jan, 2024 — Present",
    location: "Remote",
    image: "/company-logo/fastwork.png",
    isCurrent: true,
    projectsCount: "16",
    description:
      "Independent UX/UI design and web development for SME & startup clients alongside full-time work — handling direct scoping, prototyping, and delivery via Fastwork and direct engagements.",
    achievements: [
      "Self-Service Pre-Order Tracker: Built a lightweight Google Sheets-backed lookup web app enabling buyers to track pre-order status by social handle, cutting repetitive DM inquiries without changing the merchant's spreadsheet workflow.",
      "Business Web Apps & Landing Pages: Designed internal corporate expense tracking (Expense Tracker), second-hand marketplace flows, corporate websites, and car insurance lead-generation landing pages.",
      "UX/UI Advisory & End-to-End Design: Provided UX/UI consultation and delivered wireframes, high-fidelity interfaces, and interactive prototypes in Figma for SMEs and startups.",
      "Mobile PWA Publishing: Configured and published a Progressive Web App (PWA) named 'TipBox (TipBoxMe)' to the Google Play Console, managing Trusted Web Activity and asset links.",
    ],
    metrics: [
      { value: "16", label: "COMPLETED ORDERS" },
      { value: "7", label: "REPEAT HIRES" },
      { value: "100%", label: "COMPLETION RATE" },
      { value: "9", label: "TOTAL CLIENTS" },
    ],
    skills: [
      "Figma",
      "PWA",
      "Google Play Console",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    stackCaption:
      "Tools used for client UX/UI advisory, pragmatic web apps, and mobile PWA publishing.",
  },
  {
    slug: "icare-insurance",
    company: "iCare Insurance",
    role: "Front-End Developer",
    jobType: "Full-time",
    date: "Sep, 2024 — May, 2025",
    duration: "9 Months",
    location: "Bangkok, Thailand",
    image: "/company-logo/ici.jpg",
    isCurrent: false,
    projectsCount: "02",
    description:
      "Front-end development and UI design for corporate website, digital business cards, and internal tools.",
    achievements: [
      "Corporate Website: Redesigned and coded the company's corporate website and online insurance platform using Figma, Next.js, and TypeScript.",
      "iCard: Built iCard, a digital business card web app featuring QR code scanning and physical NFC card linking.",
      "Backend CMS: Maintained and updated a backend CMS for insurance sales using TypeScript and Hono.",
      "Internal Systems & LINE OA: Designed UI layouts and user workflows for internal document systems and LINE OA.",
    ],
    metrics: [
      { value: "4", label: "DELIVERABLES" },
      { value: "9 Months", label: "DURATION" },
    ],
    skills: [
      "Next.js",
      "TypeScript",
      "React",
      "Figma",
      "Mantine",
      "Hono",
      "LINE OA",
      "Tailwind CSS",
    ],
    stackCaption:
      "Next.js, TypeScript, React, and Figma used for insurance products and internal systems.",
  },
  {
    slug: "nayoo",
    company: "NaYoo",
    role: "UX/UI Designer (Intern & Co-Op)",
    jobType: "Co-Op",
    date: "2023 — 2024",
    duration: "8 Months (Intern & Co-Op)",
    location: "Khon Kaen, Thailand",
    image: "/company-logo/nayoo.jpg",
    isCurrent: false,
    projectsCount: "02",
    description:
      "Researched customer behavior, conducted user interviews, and created Figma design systems for a real estate tech startup.",
    achievements: [
      "User Research: Conducted direct user interviews, ran A/B tests, and researched user behavior to design features for a startup product.",
      "Business Alignment: Worked closely with the CEO and business team to make sure the designs met business goals.",
      "Component Library: Created clear UI components and prototypes in Figma using Auto Layout to help the dev team build features faster.",
    ],
    metrics: [{ value: "10+", label: "FEATURES DESIGNED" }],
    skills: [
      "Figma",
      "User Interviews",
      "A/B Testing",
      "Auto Layout",
      "Wireframing",
      "Prototyping",
    ],
    stackCaption:
      "Figma, user interviews, and prototyping used for startup feature design.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: "https://skillicons.dev/icons?theme=light&i=react" },
      { name: "Next.js", icon: "https://skillicons.dev/icons?theme=light&i=nextjs" },
      { name: "TypeScript", icon: "https://skillicons.dev/icons?theme=light&i=typescript" },
      { name: "Tailwind CSS", icon: "https://skillicons.dev/icons?theme=light&i=tailwind" },
      { name: "Mantine", icon: "https://svgl.app/library/mantine.svg" },
    ],
  },
  {
    category: "Design",
    skills: [
      { name: "Figma", icon: "https://skillicons.dev/icons?theme=light&i=figma" },
      { name: "UX/UI", icon: "" },
      { name: "Wireframing", icon: "" },
      { name: "Prototyping", icon: "" },
      { name: "Photoshop", icon: "https://skillicons.dev/icons?theme=light&i=ps" },
    ],
  },
  {
    category: "Backend & Database",
    skills: [
      { name: ".NET Core", icon: "https://skillicons.dev/icons?theme=light&i=dotnet" },
      { name: "C#", icon: "https://skillicons.dev/icons?theme=light&i=cs" },
      { name: "PostgreSQL", icon: "https://skillicons.dev/icons?theme=light&i=postgresql" },
      { name: "SQL Server", icon: "/sql-server.svg" },
    ],
  },
  {
    category: "Mobile",
    skills: [
      { name: "Flutter", icon: "https://skillicons.dev/icons?theme=light&i=flutter" },
      { name: "Dart", icon: "https://skillicons.dev/icons?theme=light&i=dart" },
      { name: "React Native", icon: "https://skillicons.dev/icons?theme=light&i=react" },
    ],
  },
  {
    category: "Tools & Deployment",
    skills: [
      { name: "Git", icon: "https://skillicons.dev/icons?theme=light&i=git" },
      { name: "GitHub", icon: "https://skillicons.dev/icons?theme=light&i=github" },
      { name: "Vercel", icon: "https://skillicons.dev/icons?theme=light&i=vercel" },
      { name: "Nginx", icon: "https://skillicons.dev/icons?theme=light&i=nginx" },
      { name: "Docker", icon: "https://skillicons.dev/icons?theme=light&i=docker" },
      { name: "Railway", icon: "/railway.svg" },
    ],
  },
];
