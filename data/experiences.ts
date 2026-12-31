import { copy, type JobExperience } from "@/lib/types";
import type { ProjectSlug } from "./projects";

export const EXPERIENCES: (JobExperience & { projects: ProjectSlug[] })[] = [
  {
    slug: "baac",
    company: "BAAC",
    logo: "/company-logo/baac.jpg",
    type: "fullTime",
    role: "Software Developer",
    period: copy("Jun 2025 – Present", "มิ.ย. 2568 – ปัจจุบัน"),
    location: copy("Bangkok", "กรุงเทพฯ"),
    summary: copy(
      "Redesigned and rebuilt the Flutter interface for BAAC Astaffs, a timekeeping app for bank employees.",
      "ออกแบบหน้าจอใหม่และพัฒนา BAAC Astaffs แอปลงเวลาของพนักงาน ธ.ก.ส.",
    ),
    work: [
      copy(
        "Redesigned BAAC Astaffs in Figma and rebuilt the interface in Flutter for over 20k employees nationwide.",
        "ออกแบบหน้าจอ BAAC Astaffs ใหม่ใน Figma และพัฒนาด้วย Flutter สำหรับพนักงาน ธ.ก.ส. กว่า 2 หมื่นคนทั่วประเทศ",
      ),
      copy(
        "Currently migrating the backend to microservices in C# and .NET Core to improve performance as more employees use the app at once.",
        "กำลังปรับ Backend เป็น Microservices ด้วย C# และ .NET Core เพื่อให้ระบบรองรับพนักงานที่ใช้งานพร้อมกันได้มากขึ้น",
      ),
    ],
    tools: ["Figma", "Flutter", "Dart", "C#", ".NET Core", "SQL Server", "Docker", "GitLab CI/CD"],
    projects: ["baac-astaffs"],
  },
  {
    slug: "fastwork",
    company: "Fastwork",
    logo: "/company-logo/fastwork.png",
    type: "freelance",
    role: "UX/UI Designer & Web Developer",
    period: copy("Jan 2024 – Present", "ม.ค. 2567 – ปัจจุบัน"),
    location: copy("Remote", "ทำงานทางไกล"),
    summary: copy(
      "Design and build websites for small businesses, including a pre-order tracker connected to Google Sheets.",
      "ออกแบบและพัฒนาเว็บให้ธุรกิจขนาดเล็ก เช่น เว็บเช็กพรีออเดอร์ที่เชื่อมกับ Google Sheets",
    ),
    work: [
      copy(
        "Built a pre-order tracker that reads from the shop’s existing Google Sheet so buyers can check their own orders.",
        "ทำหน้าเช็กสถานะพรีออเดอร์ให้ลูกค้าค้นหาได้เอง โดยดึงข้อมูลจาก Google Sheets ที่ร้านใช้อยู่",
      ),
      copy(
        "Work directly with clients on the scope, wireframes and clickable prototypes. Past projects include a second-hand marketplace and a car insurance landing page.",
        "กำหนดขอบเขตงานร่วมกับลูกค้า ทำ Wireframe และสร้าง Interactive Prototype ให้ลองใช้ ตัวอย่างงานมีทั้งเว็บซื้อขายของมือสองและ Landing Page ประกันรถยนต์",
      ),
      copy(
        "Advised TipBoxMe on UX/UI and helped publish its web app on Google Play.",
        "ให้คำปรึกษาด้าน UX/UI แก่ TipBoxMe และช่วยนำเว็บแอปขึ้น Google Play",
      ),
    ],
    tools: ["Figma", "Next.js", "React", "TypeScript", "Tailwind CSS", "Google Sheets", "Google Play Console"],
    projects: ["whale-services-website", "preorder-tracker"],
  },
  {
    slug: "icare-insurance",
    company: "iCare Insurance",
    logo: "/company-logo/ici.jpg",
    type: "fullTime",
    role: "Front-End Developer",
    period: copy("Sep 2024 – May 2025", "ก.ย. 2567 – พ.ค. 2568"),
    location: copy("Bangkok", "กรุงเทพฯ"),
    summary: copy(
      "Built the company website and iCard, a digital business card that supports QR codes and NFC.",
      "พัฒนาเว็บไซต์บริษัทและ iCard นามบัตรดิจิทัลที่เปิดได้ด้วยการสแกน QR Code หรือแตะบัตร NFC",
    ),
    work: [
      copy(
        "Designed the insurance website in Figma and built the mobile and desktop layouts with Next.js and TypeScript.",
        "ออกแบบเว็บไซต์ประกันภัยใน Figma และพัฒนาหน้าเว็บสำหรับมือถือและคอมพิวเตอร์ด้วย Next.js และ TypeScript",
      ),
      copy(
        "Built iCard so customers could open a digital business card on their phone by scanning a QR code or tapping an NFC card.",
        "พัฒนา iCard ให้ลูกค้าเปิดนามบัตรดิจิทัลบนมือถือด้วยการสแกน QR Code หรือแตะบัตร NFC",
      ),
      copy(
        "Maintained the sales team’s content management system and designed screens for LINE Official Account.",
        "ดูแล CMS ของทีมขายและออกแบบหน้าจอสำหรับ LINE Official Account",
      ),
    ],
    tools: ["Next.js", "React", "TypeScript", "Mantine", "Hono", "Figma", "LINE OA"],
    projects: ["company-profile-website"],
  },
  {
    slug: "nayoo",
    company: "NaYoo",
    logo: "/company-logo/nayoo.jpg",
    type: "coOp",
    role: "UX/UI Designer",
    period: copy("2023 – 2024", "2566 – 2567"),
    location: copy("Khon Kaen", "ขอนแก่น"),
    summary: copy(
      "Interviewed homebuyers and designed a feature for comparing building materials across properties.",
      "สัมภาษณ์คนซื้อบ้านและออกแบบฟีเจอร์ “วัสดุดี” ให้เปรียบเทียบวัสดุของแต่ละโครงการได้",
    ),
    work: [
      copy(
        "Spent eight months as an intern and co-op designer, interviewing users and working with the business team to decide what each property listing should show.",
        "ระหว่างฝึกงานและสหกิจศึกษา 8 เดือน ทำ User Interviews แล้วร่วมกับทีมธุรกิจเลือกข้อมูลที่ควรแสดงในหน้าประกาศขายบ้าน",
      ),
      copy(
        "Tested six layouts for Wasadu Dee by asking buyers to find the materials and brands used in a home.",
        "ทำ Usability Testing กับ Wireframe ฟีเจอร์วัสดุดี 6 แบบ โดยให้ผู้ใช้ลองหาชนิดและยี่ห้อของวัสดุที่ใช้ในบ้าน",
      ),
      copy(
        "Created reusable components in Figma with Auto Layout and documented each variant for developers.",
        "สร้าง Component Library ใน Figma ด้วย Auto Layout พร้อมตัวอย่างแต่ละรูปแบบสำหรับทีมพัฒนา",
      ),
    ],
    tools: ["Figma", "Auto Layout", "A/B Testing", "Wireframing", "Prototyping"],
    projects: ["nayoo-wasadudee"],
  },
];
