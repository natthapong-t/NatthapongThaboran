import { copy, type JobExperience } from "@/lib/types";
import type { ProjectSlug } from "./projects";

export const EXPERIENCES: (JobExperience & { projects: ProjectSlug[] })[] = [
  {
    slug: "baac",
    company: "BAAC",
    logo: "/company-logo/baac.jpg",
    type: "fullTime",
    role: copy("Software Developer", "นักพัฒนาซอฟต์แวร์"),
    period: copy("Jun 2025 – Present", "มิ.ย. 2568 – ปัจจุบัน"),
    location: copy("Bangkok", "กรุงเทพฯ"),
    summary: copy(
      "I work on Astaffs, the mobile app BAAC employees use to clock in and request leave.",
      "ผมดูแล Astaffs แอปที่พนักงาน ธ.ก.ส. ใช้ลงเวลาและยื่นลา",
    ),
    work: [
      copy(
        "I redesigned the screens in Figma and rebuilt the mobile app’s interface in Flutter for over 20,000 employees across Thailand.",
        "ผมออกแบบหน้าจอใหม่ใน Figma แล้วพัฒนาส่วนที่พนักงานใช้ด้วย Flutter สำหรับพนักงานกว่า 20,000 คนทั่วประเทศ",
      ),
      copy(
        "I built new services in C# and .NET Core and tested them with the app. Planning the switch means working around the hours when employees need to clock in.",
        "ผมพัฒนาบริการหลังบ้านชุดใหม่ด้วย C# และ .NET Core แล้วทดสอบกับแอป ขั้นต่อไปคือวางแผนสลับระบบโดยเลี่ยงช่วงที่พนักงานต้องลงเวลา",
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
    role: copy("UX/UI Designer & Web Developer", "นักออกแบบ UX/UI และพัฒนาเว็บไซต์"),
    period: copy("Jan 2024 – Present", "ม.ค. 2567 – ปัจจุบัน"),
    location: copy("Remote", "ทำงานทางไกล"),
    summary: copy(
      "I design websites and build small web apps for shops and service businesses alongside my full-time work.",
      "นอกเวลางานประจำ ผมรับออกแบบเว็บไซต์และทำเว็บแอปให้ร้านค้าและธุรกิจบริการ",
    ),
    work: [
      copy(
        "For a pre-order shop, I connected a customer lookup page to the Google Sheet the owner was already updating.",
        "ร้านพรีออเดอร์มีตารางออเดอร์อยู่แล้ว ผมเลยทำหน้าเช็กสถานะสำหรับลูกค้าโดยดึงข้อมูลจาก Google Sheets ไฟล์นั้น",
      ),
      copy(
        "I work directly with clients to agree on the scope, sketch the screens and test a clickable prototype. Projects have included a service company’s website, a second-hand marketplace and a car insurance landing page.",
        "ผมคุยขอบเขตงานกับลูกค้าโดยตรง ร่างหน้าจอและทำต้นแบบให้ลองกด ทั้งเว็บบริษัทบริการ ตลาดสินค้ามือสอง และหน้าแนะนำประกันรถยนต์",
      ),
      copy(
        "For TipBoxMe, I advised on UX/UI and helped publish the mobile web app on Google Play.",
        "สำหรับ TipBoxMe ผมให้คำปรึกษาด้าน UX/UI และช่วยนำเว็บแอปขึ้น Google Play",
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
    role: copy("Front-End Developer", "นักพัฒนาเว็บส่วนหน้า"),
    period: copy("Sep 2024 – May 2025", "ก.ย. 2567 – พ.ค. 2568"),
    location: copy("Bangkok", "กรุงเทพฯ"),
    summary: copy(
      "I built the company website and a digital business card that works with QR codes and NFC.",
      "ผมทำเว็บไซต์บริษัทและนามบัตรดิจิทัลที่เปิดได้ทั้งจาก QR Code และการแตะบัตร NFC",
    ),
    work: [
      copy(
        "I designed the insurance website in Figma and built the responsive pages with Next.js and TypeScript.",
        "ผมออกแบบเว็บประกันภัยใน Figma แล้วใช้ Next.js กับ TypeScript พัฒนาให้ใช้งานได้ทั้งบนมือถือและคอมพิวเตอร์",
      ),
      copy(
        "I built iCard so a customer could open a digital business card by scanning a QR code or tapping a physical card.",
        "ผมพัฒนา iCard เพื่อให้ลูกค้าสแกน QR Code หรือแตะบัตรที่มี NFC เพื่อเปิดนามบัตรบนมือถือ",
      ),
      copy(
        "I also maintained the sales team’s content management system and designed screens for LINE Official Account.",
        "ผมดูแลระบบจัดการเนื้อหาของทีมขายและออกแบบหน้าจอสำหรับ LINE Official Account ด้วย",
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
    role: copy("UX/UI Designer", "นักออกแบบ UX/UI"),
    period: copy("2023 – 2024", "2566 – 2567"),
    location: copy("Khon Kaen", "ขอนแก่น"),
    summary: copy(
      "I interviewed homebuyers and designed ways to compare the materials used in different homes.",
      "ผมสัมภาษณ์คนซื้อบ้านและออกแบบวิธีเปรียบเทียบวัสดุที่ใช้ในแต่ละโครงการ",
    ),
    work: [
      copy(
        "During my eight-month internship and co-op, I interviewed users and worked with the business team to decide what information buyers needed on a listing.",
        "ตลอด 8 เดือนที่ฝึกงานและทำสหกิจ ผมสัมภาษณ์ผู้ใช้แล้วคุยกับทีมธุรกิจว่าหน้าประกาศควรแสดงข้อมูลอะไรบ้าง",
      ),
      copy(
        "For Wasadu Dee, I tried six layouts and tested how buyers found materials and brands on a property page.",
        "สำหรับฟีเจอร์วัสดุดี ผมทำแบบร่าง 6 แบบ แล้วลองให้ผู้ใช้หาข้อมูลวัสดุและยี่ห้อที่ใช้ในบ้าน",
      ),
      copy(
        "I built reusable Figma components with Auto Layout and documented the variants for the developers.",
        "ผมทำชุดคอมโพเนนต์ใน Figma ด้วย Auto Layout และเตรียมตัวอย่างแต่ละรูปแบบให้ทีมพัฒนา",
      ),
    ],
    tools: ["Figma", "Auto Layout", "A/B testing", "Wireframing", "Prototyping"],
    projects: ["nayoo-wasadudee"],
  },
];
