import { copy, type Project } from "@/lib/types";

export const PROJECTS = [
  {
    slug: "baac-astaffs",
    title: copy("BAAC Astaffs", "Astaffs ธ.ก.ส."),
    category: "mobile",
    status: "live",
    featured: true,
    cover: "/project-thumbnail/astaffs.jpg",
    summary: copy(
      "I put the clock-in button on the first screen. Now I’m planning the backend switch around the morning rush.",
      "ผมวางปุ่มลงเวลาไว้ที่หน้าแรก ตอนนี้กำลังวางแผนย้ายระบบหลังบ้านให้พนักงานยังลงเวลาได้ตามปกติทุกเช้า",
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
      "After testing six layouts, I grouped materials by type of work so buyers could compare the roofs or walls of two homes.",
      "หลังทดสอบแบบร่าง 6 แบบ ผมแยกวัสดุตามประเภทงานก่อสร้าง ให้คนซื้อบ้านเทียบได้ว่าหลังคาหรือผนังของแต่ละหลังใช้วัสดุอะไร",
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
      "I gave AC cleaning, renovations and after-sales support their own links so customers could go straight to the service they needed.",
      "ผมแยกล้างแอร์ รีโนเวท และบริการหลังการขายไว้ในเมนูหลัก ลูกค้าจึงเลือกบริการที่ต้องการได้ตั้งแต่หน้าแรก",
    ),
  },
  {
    slug: "preorder-tracker",
    title: copy("Pre-order tracker", "เว็บเช็กสถานะพรีออเดอร์"),
    category: "web",
    status: "client",
    featured: true,
    cover: null,
    summary: copy(
      "I built a page where buyers can check their orders. The shop still updates the same Google Sheet it uses every day.",
      "ผมทำเว็บให้ลูกค้าเช็กสถานะได้เอง ร้านยังอัปเดตออเดอร์ใน Google Sheets ไฟล์เดิมที่ใช้ทุกวัน",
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
      "I designed and built a homepage with two ways in. Visitors can explore insurance plans or look up a claim by its reference number.",
      "ผมออกแบบและพัฒนาหน้าแรกให้ลูกค้าเลือกดูประกันหรือค้นหาเคลมด้วยเลขรับแจ้งเคลมได้จากหน้าเดียวกัน",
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
      "I combined two search fields into one and moved the appointment counts into the status filter.",
      "ผมรวมช่องค้นหาสองจุดให้เหลือจุดเดียว แล้วย้ายจำนวนนัดแต่ละสถานะมาไว้ในตัวกรอง",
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
      "I prototyped a handoff where staff prepare orders on a computer, then scan parcels and collect the courier’s signature on a phone.",
      "ผมทำต้นแบบให้ร้านเตรียมรายการบนคอม พอขนส่งมาถึงก็ใช้มือถือสแกนพัสดุและเก็บลายเซ็นพนักงานขนส่ง",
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
      "I explored light and dark layouts for a steel supplier, using product photography and oversized type to introduce each service.",
      "ผมลองจัดหน้าสินค้าและบริการแปรรูปเหล็กทั้งธีมสว่างและมืด โดยใช้ภาพสินค้าและตัวอักษรขนาดใหญ่",
    ),
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof PROJECTS)[number]["slug"];
