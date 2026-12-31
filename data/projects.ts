import { copy, type Project } from "@/lib/types";

export const PROJECTS = [
  {
    slug: "baac-astaffs",
    title: copy("BAAC Astaffs", "BAAC Astaffs"),
    category: "mobile",
    status: "live",
    featured: true,
    cover: "/project-thumbnail/astaffs.jpg",
    summary: copy(
      "The app checks the employee’s location against the branch’s designated area before allowing them to clock in.",
      "แอปตรวจสอบพิกัดก่อนลงเวลา พนักงานลงเวลาได้เฉพาะเมื่ออยู่ในพื้นที่ที่สาขากำหนด",
    ),
  },
  {
    slug: "nayoo-wasadudee",
    title: copy("NaYoo · Wasadu Dee", "น่าอยู่ · วัสดุดี"),
    category: "ux",
    status: "live",
    featured: true,
    cover: "/project-thumbnail/nayoo-wasadudee.png",
    summary: copy(
      "Homebuyers can compare materials by part of the house, from the roof to the walls, and see which brands each developer uses.",
      "คนซื้อบ้านเลือกดูวัสดุทีละส่วนได้ เช่น เทียบว่าหลังคาของแต่ละโครงการใช้วัสดุอะไร ยี่ห้อไหน",
    ),
  },
  {
    slug: "whale-services-website",
    title: copy("Whale Services", "Whale Services"),
    category: "design",
    status: "live",
    featured: true,
    cover: "/project-thumbnail/whale-services.jpg",
    summary: copy(
      "Visitors can go straight to AC cleaning, renovations or after-sales support from the main menu.",
      "เว็บไซต์บริการดูแลอาคารที่แยกเมนูล้างแอร์ รีโนเวท และบริการหลังการขายไว้บนหน้าแรก",
    ),
  },
  {
    slug: "preorder-tracker",
    title: copy("Usamimishop", "Usamimishop"),
    category: "web",
    status: "client",
    featured: true,
    cover: "/project-thumbnail/usamimishop.png",
    summary: copy(
      "A pre-order tracker where buyers use their X handle to check order status, payment amounts and shipping batches to Thailand.",
      "ลูกค้าใช้ชื่อบัญชี X เช็กสถานะพรีออเดอร์ ยอดชำระ และรอบส่งสินค้ากลับไทยได้ในหน้าเดียว",
    ),
  },
  {
    slug: "company-profile-website",
    title: copy("iCare Insurance", "ไอแคร์ ประกันภัย"),
    category: "web",
    status: "demo",
    featured: false,
    cover: "/project-thumbnail/company-website.jpg",
    summary: copy(
      "A homepage demo for browsing insurance plans and looking up a claim by its reference number.",
      "ตัวอย่างหน้าเว็บสำหรับเลือกดูแผนประกันและค้นหาเคลมด้วยเลขรับแจ้งเคลม",
    ),
  },
  {
    slug: "betask-redesign",
    title: copy("BeTask appointments", "BeTask · จัดการนัดหมาย"),
    category: "ux",
    status: "exercise",
    featured: false,
    cover: "/project-thumbnail/betask.png",
    summary: copy(
      "A single search field replaces two competing ones. The status filter shows how many appointments match each option.",
      "หน้าจัดการนัดหมายแบบใหม่รวมช่องค้นหาไว้จุดเดียว และแสดงจำนวนนัดแต่ละสถานะในตัวกรอง",
    ),
  },
  {
    slug: "shipnity-case-study",
    title: copy("Shipnity courier handoff", "Shipnity · ส่งพัสดุให้ขนส่ง"),
    category: "ux",
    status: "exercise",
    featured: false,
    cover: "/project-thumbnail/shipnity.png",
    summary: copy(
      "In this prototype, shop staff prepare orders on a computer, then scan parcels and collect the courier’s signature on a phone.",
      "Prototype สำหรับร้านค้า เริ่มจากเตรียมรายการส่งบนคอมพิวเตอร์ แล้วใช้มือถือสแกนพัสดุและให้ขนส่งเซ็นรับ",
    ),
  },
  {
    slug: "steelx-landing",
    title: copy("SteelX", "SteelX"),
    category: "design",
    status: "concept",
    featured: false,
    cover: "/project-thumbnail/steelx.png",
    summary: copy(
      "Light and dark designs for a steel supplier’s website, with large product photos and a separate section for processing services.",
      "คอนเซปต์เว็บไซต์ผู้จำหน่ายเหล็กทั้ง Light Mode และ Dark Mode ใช้ภาพขนาดใหญ่แสดงสินค้าและบริการแปรรูป",
    ),
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof PROJECTS)[number]["slug"];
