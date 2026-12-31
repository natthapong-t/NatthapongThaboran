import { copy, type CaseStudy, type GalleryImage, type Localized } from "@/lib/types";
import type { ProjectSlug } from "./projects";

function slide(file: string, en: string, th: string, width = 1600, height = 900): GalleryImage {
  return { src: `/project-gallery/${file}`, caption: copy(en, th), width, height };
}

// Keep the source slices at their native aspect ratios so adjacent illustrations join.
function website(folder: "ici" | "whale-services", captions: Localized[]): GalleryImage[] {
  const heights = folder === "ici"
    ? [1072, 1071, 1072, 1072, 1072, 1071, 1072]
    : [1080, 1080, 1080, 1080, 1080, 1203];
  return captions.map((caption, i) => ({
    src: `/project-gallery/${folder}/Slice ${i + 1}.jpg`, caption, width: 1920, height: heights[i],
  }));
}

export const CASE_STUDIES: Record<ProjectSlug, CaseStudy> = {
  "baac-astaffs": {
    lead: copy(
      "How does the app know whether an employee is close enough to their branch to clock in?",
      "แอปรู้ได้อย่างไรว่าพนักงานอยู่ในเขตลงเวลาของสาขา?",
    ),
    role: copy(
      "Redesigned the interface in Figma and rebuilt it in Flutter. Current work focuses on the backend migration.",
      "ออกแบบหน้าจอใหม่ใน Figma พัฒนาแอปด้วย Flutter และกำลังปรับ Backend เป็น Microservices",
    ),
    links: [{ label: copy("View on Google Play", "ดูบน Google Play"), href: "https://play.google.com/store/apps/details?id=tech.baac.hrit.baacastaffs&hl=th" }],
    tools: ["Figma", "Flutter", "Dart", "C#", ".NET Core"],
    sections: [
      {
        heading: copy("Checking the branch boundary", "ตรวจสอบพิกัดด้วย Geofencing"),
        body: copy(
          "When an employee taps the clock-in button, BAAC Astaffs compares their current location with the branch coordinates. The app only allows clock-in within the designated area for that branch.",
          "เมื่อพนักงานกดลงเวลา BAAC Astaffs จะเทียบพิกัดปัจจุบันของพนักงานกับพิกัดสาขา หากอยู่ในขอบเขตที่กำหนดจึงจะลงเวลาได้",
        ),
        images: [{
          src: "/project-thumbnail/astaffs.jpg", width: 960, height: 540,
          caption: copy(
            "The Flutter app on iOS and Android. The green clock-in button is on the first screen.",
            "หน้าหลักของแอปบน iOS และ Android เห็นปุ่มลงเวลาสีเขียวตั้งแต่เปิดแอป",
          ),
        }],
      },
      {
        heading: copy("Moving the backend to microservices", "ปรับ Backend เป็น Microservices"),
        body: copy(
          "The Flutter app is live and supports over 20k employees nationwide. Work is underway to split the backend into .NET Core microservices. The goal is to improve response times when many employees clock in at once.",
          "แอปเวอร์ชัน Flutter เปิดใช้งานแล้วสำหรับพนักงานกว่า 2 หมื่นคนทั่วประเทศ ขณะนี้กำลังแยก Backend เป็น Microservices ด้วย .NET Core เพื่อให้ระบบตอบสนองได้เร็วขึ้นเมื่อพนักงานจำนวนมากลงเวลาพร้อมกัน",
        ),
      },
    ],
  },
  "nayoo-wasadudee": {
    lead: copy(
      "Two homes cost about the same. How can a buyer tell what each one is built with?",
      "บ้านสองหลังราคาใกล้กัน ใช้วัสดุต่างกันตรงไหน?",
    ),
    role: copy(
      "Interviewed five groups, tested six layouts and designed the Wasadu Dee feature for NaYoo.",
      "สัมภาษณ์ผู้เกี่ยวข้อง 5 กลุ่ม ทดสอบ Wireframe 6 แบบ และออกแบบฟีเจอร์วัสดุดีบนเว็บน่าอยู่",
    ),
    tools: ["Figma", "Auto Layout", "LINE Official Account"],
    sections: [
      {
        heading: copy("Finding the material and the brand", "ถ้าอยากรู้เรื่องหลังคา ควรดูตรงไหน?"),
        body: copy(
          "Interviews with NaYoo users, homebuilders, contractors, developers and building supply retailers highlighted two details buyers wanted to compare — material and brand. After testing six layouts, I grouped the information by type of work so buyers could go straight to the part of the house they cared about.",
          "จากการคุยกับผู้ใช้เว็บน่าอยู่ คนที่เคยสร้างบ้าน ผู้รับเหมา เจ้าของโครงการ และร้านวัสดุก่อสร้าง พบว่าคนซื้อบ้านอยากรู้ทั้งชนิดและยี่ห้อของวัสดุ หลังทดสอบ Wireframe จึงแยกข้อมูลตามประเภทงานก่อสร้าง ใครสนใจหลังคาก็เปิดดูเฉพาะส่วนนั้นได้",
        ),
        images: [
          slide("nayoo/1-wireframes-section.png",
            "Six layouts for the materials section, from single rows to groups of images.",
            "Wireframe 6 แบบของส่วนวัสดุในหน้ารายละเอียดบ้าน ลองทั้งการเรียงเป็นแถวและจัดเป็นกลุ่มภาพ"),
          slide("nayoo/3-ui-detail.png",
            "The final view groups items by construction trade and pairs each photo with the material and brand.",
            "หน้าที่เลือกใช้แยกหมวดตามประเภทงานก่อสร้าง วางชื่อวัสดุและยี่ห้อไว้กับรูป"),
        ],
      },
      {
        heading: copy("A clue before opening a listing", "รู้ตั้งแต่หน้ารวมว่าบ้านหลังไหนมีข้อมูลวัสดุ"),
        body: copy(
          "The listing card already shows a photo, price and location. A small Wasadu Dee label near the top tells buyers which listings include material details.",
          "นอกจากภาพ ราคา และทำเลแล้ว ป้ายวัสดุดีที่ด้านบนของการ์ดยังบอกว่าบ้านหลังไหนมีข้อมูลวัสดุให้ดูต่อ",
        ),
        images: [
          slide("nayoo/2-wireframes-cards.png", "Testing the position of the label on six listing cards.", "ตำแหน่งป้ายวัสดุดีบนการ์ดบ้านทั้ง 6 แบบ"),
          slide("nayoo/4-ui-listing.png", "The selected label alongside nearby listings.", "การ์ดที่เลือกใช้เมื่อวางเทียบกับโครงการอื่นในหน้ารวม"),
        ],
      },
      {
        heading: copy("From Figma to the rest of NaYoo", "ส่งต่อแบบให้ทีมพัฒนา"),
        body: copy(
          "The web team received reusable Figma components and layout rules. The LINE designs covered the menus and property previews agents send to buyers.",
          "ชุดงานที่ส่งให้ทีมเว็บมีทั้ง Component และแนวทางจัด Layout ใน Figma ส่วนงานบน LINE ครอบคลุมเมนูและข้อความแนะนำโครงการที่นายหน้าใช้ส่งให้ลูกค้า",
        ),
        images: [
          slide("nayoo/5-design-system.png", "Type, colours and component variants in the design system.", "ตัวอักษร สี และ Component Variants ใน Design System"),
          slide("nayoo/6-line-oa.png", "Property previews and menus for LINE Official Account.", "ตัวอย่างข้อมูลบ้านและเมนูใน LINE Official Account"),
        ],
      },
    ],
  },
  "whale-services-website": {
    lead: copy(
      "Someone looking for AC cleaning should be able to find it as soon as the homepage opens.",
      "ถ้าลูกค้าเข้ามาเพราะอยากล้างแอร์ เขาควรเจอบริการนี้ทันที",
    ),
    role: copy(
      "Designed the navigation and homepage layout, including the colour palette and illustrations.",
      "ออกแบบเมนูและจัดลำดับเนื้อหาบนหน้าแรก รวมถึงเลือกสีและภาพประกอบสำหรับเว็บไซต์",
    ),
    tools: ["Figma"],
    links: [
      { label: copy("Visit website", "ดูเว็บจริง"), href: "https://whale.services/" },
      { label: copy("Open Figma", "ดูแบบใน Figma"), href: "https://www.figma.com/design/OTNRCtR5JQcDuIyjt0dXNE/Whale-Service?node-id=0-1&t=zNEidpB4Sa7OyIBA-1" },
    ],
    sections: [
      {
        heading: copy("Three services in the main menu", "ให้ลูกค้าเลือกจากงานที่ต้องการ"),
        body: copy(
          "Customers who know what they need can choose AC cleaning, renovations or after-sales support from the main menu. Further down, photos and short descriptions explain what each team does.",
          "ลูกค้าที่รู้ว่าต้องการจ้างงานอะไรเลือกได้เลยจากเมนูล้างแอร์ รีโนเวท หรือบริการหลังการขาย ส่วนคนที่อยากดูรายละเอียดก่อน เลื่อนลงมาอ่านคำอธิบายพร้อมภาพงานของแต่ละทีมได้",
        ),
        layout: "continuous",
        images: website("whale-services", [
          copy("The main menu links to each of the three services and the contact page.", "เมนูบริการทั้งสามและปุ่มติดต่อที่ด้านบนของหน้าแรก"),
          copy("An introduction to the company and its technicians.", "ประวัติบริษัทและทีมช่าง"),
          copy("Photos introduce each service team.", "ภาพประกอบของทั้งสามหน่วยบริการ"),
          copy("The team’s process and reporting.", "วิธีทำงานและการรายงานผลของทีม"),
          copy("Examples of industries served.", "ตัวอย่างกลุ่มธุรกิจที่ใช้บริการ"),
          copy("The final contact links and footer.", "ช่องทางติดต่อและเมนูท้ายหน้า"),
        ]),
      },
      {
        heading: copy("A second project together", "ลูกค้ากลับมาจ้างครั้งที่สอง"),
        body: copy(
          "Whale Services left this review on Fastwork after hiring me again.",
          "หลังกลับมาจ้างอีกครั้ง ทีม Whale Services เขียนรีวิวนี้ไว้บน Fastwork",
        ),
        extra: "review",
      },
    ],
  },
  "preorder-tracker": {
    lead: copy(
      "Pre-order tracking for Usamimishop customers, from purchase to shipping back to Thailand.",
      "ระบบติดตามพรีออเดอร์ของ Usamimishop ตั้งแต่สั่งซื้อจนถึงรอบส่งสินค้ากลับไทย",
    ),
    role: copy(
      "Built the order lookup and filters using the shop’s existing Google Sheets records.",
      "พัฒนาหน้าค้นหาและตัวกรองออเดอร์ โดยเชื่อมกับ Google Sheets ที่ร้านใช้จัดการคำสั่งซื้อ",
    ),
    tools: ["Google Sheets API", "Netlify"],
    links: [{ label: copy("Visit live website", "ดูเว็บไซต์จริง"), href: "https://usamimishop.netlify.app/" }],
    sections: [
      {
        heading: copy("Search by X handle", "ค้นหาด้วยชื่อบัญชี X"),
        body: copy(
          "The shop updates orders in Google Sheets. Buyers enter the X handle they used to order, with or without @, to see the latest status and payment amount.",
          "ร้านอัปเดตออเดอร์ใน Google Sheets ไฟล์เดิม ลูกค้ากรอกชื่อบัญชี X ที่ใช้สั่งซื้อ จะใส่ @ หรือเว้นไว้ก็ได้ แล้วดูสถานะและยอดชำระได้ทันที",
        ),
        layout: "devices",
        images: [
          {
            src: "/project-thumbnail/usamimishop.png", width: 1680, height: 945,
            caption: copy("Desktop search page", "หน้าค้นหาบนคอมพิวเตอร์"),
          },
          {
            src: "/project-gallery/usamimishop/mobile.png", width: 585, height: 1266,
            caption: copy("Mobile search page", "หน้าค้นหาบนมือถือ"),
          },
        ],
      },
      {
        heading: copy("Orders across multiple shipments", "เมื่อสินค้าในบัญชีเดียวกันมาคนละรอบ"),
        body: copy(
          "A buyer with several pre-orders can filter by shipping batch to see which items are coming to Thailand together.",
          "ถ้าสินค้ามีหลายรอบส่งกลับไทย ลูกค้าเลือกรอบที่สนใจเพื่อดูว่าสินค้าชิ้นไหนจะมาพร้อมกันได้",
        ),
        extra: "tracker",
      },
    ],
  },
  "company-profile-website": {
    lead: copy(
      "Some visitors need insurance. Others already have a claim number in hand.",
      "บางคนเข้ามาหาประกัน บางคนมีเลขเคลมอยู่ในมือแล้ว",
    ),
    role: copy(
      "Designed the homepage in Figma and built the mobile and desktop layouts with Next.js and TypeScript.",
      "ออกแบบหน้าแรกใน Figma และพัฒนาเว็บสำหรับมือถือและคอมพิวเตอร์ด้วย Next.js และ TypeScript",
    ),
    note: copy(
      "This is a portfolio demo. Use it to explore the screens only. Please keep real policy and claim details out of the form.",
      "เว็บนี้เป็นตัวอย่างหน้าจอสำหรับดูผลงาน กรุณาอย่ากรอกข้อมูลกรมธรรม์หรือเลขเคลมจริง",
    ),
    tools: ["Next.js", "React", "TypeScript", "Mantine", "Figma"],
    links: [
      { label: copy("View website demo", "ดูตัวอย่างหน้าเว็บ"), href: "https://corporate-website-demo.vercel.app/" },
      { label: copy("Open Figma", "ดูแบบใน Figma"), href: "https://www.figma.com/design/dkDXSLaJ89IVuw517sbyfr/-DRAFT--iCare-Insurance?node-id=113-398&t=4GBUnDg5IaeQkgn3-1" },
    ],
    sections: [
      {
        heading: copy("Two tasks above the product list", "เลือกประกันหรือค้นหาเคลมได้จากหน้าแรก"),
        body: copy(
          "A claim lookup field sits just below the button for finding insurance. The product list further down groups plans by what they cover, from homes and cars to cargo in transit.",
          "ใต้ปุ่มค้นหาประกันมีช่องให้กรอกเลขรับแจ้งเคลม ถัดลงมาเป็นแผนประกันที่แบ่งตามสิ่งที่คุ้มครอง เช่น รถ บ้าน และสินค้าระหว่างขนส่ง",
        ),
        layout: "continuous",
        images: website("ici", [
          copy("The homepage pairs plan discovery with a claim reference field.", "ปุ่มค้นหาประกันและช่องกรอกเลขรับแจ้งเคลม"),
          copy("An icon for each product category.", "ไอคอนของประกันแต่ละประเภท"),
          copy("Motor insurance with a road illustration.", "ภาพประกอบหมวดประกันรถ"),
          copy("Cargo insurance with a container ship.", "ประกันขนส่งสินค้าและภาพเรือบรรทุก"),
          copy("Home insurance with a model house.", "ประกันที่อยู่อาศัยและภาพบ้านจำลอง"),
          copy("A link back to all products.", "ปุ่มดูผลิตภัณฑ์ทั้งหมด"),
          copy("Company details and contact information.", "ข้อมูลบริษัทและช่องทางติดต่อ"),
        ]),
      },
    ],
  },
  "betask-redesign": {
    lead: copy(
      "When the phone rings, which of two search boxes should the receptionist use?",
      "ลูกค้าโทรมาเลื่อนนัด พนักงานควรใช้ช่องค้นหาไหน?",
    ),
    role: copy(
      "Redesigned the appointment table and mapped the customer journey from booking on LINE to visiting the salon.",
      "ออกแบบตารางนัดหมายใหม่และทำ Customer Journey Map ตั้งแต่ลูกค้าจองผ่าน LINE จนถึงเข้ารับบริการที่ร้าน",
    ),
    tools: ["Figma"],
    sections: [
      {
        heading: copy("One search box, with counts in the filter", "รวมช่องค้นหาและย้ายจำนวนไปไว้กับสถานะ"),
        body: copy(
          "The original screen had two search fields and five separate totals. The prototype combines the search fields and shows the appointment count beside each status in the filter.",
          "เดิมหน้าจอมีช่องค้นหา 2 จุดและกล่องสรุปยอด 5 กล่อง Prototype ใหม่เหลือช่องค้นหาเดียว และแสดงจำนวนนัดไว้ข้างแต่ละสถานะในตัวกรอง",
        ),
        layout: "compare",
        images: [
          slide("betask/1-before.jpg",
            "Before. Two search fields sit below a row of totals. Open the image to see the full table.",
            "ก่อนปรับ มีช่องค้นหาสองจุดใต้ยอดสรุป เปิดภาพเพื่อดูตารางเต็ม",
            1600, 1458),
          slide("betask/2-after-filter.png",
            "Prototype. The status filter opens inside the table controls and lists the counts.",
            "Prototype ที่ปรับแล้ว ตัวกรองสถานะอยู่ในแถวเดียวกับตัวกรองอื่นและแสดงจำนวนในรายการ"),
        ],
      },
      {
        heading: copy("Making room for the appointments", "เหลือพื้นที่ให้ข้อมูลนัดหมาย"),
        body: copy(
          "A menu on each row holds the actions for that appointment. Checkboxes let staff manage several bookings together, while notifications and account settings stay in the top bar.",
          "แต่ละแถวมีเมนูสำหรับจัดการนัดนั้นโดยเฉพาะ พนักงานเลือกหลายแถวพร้อมกันได้ด้วยช่องทำเครื่องหมาย ส่วนการแจ้งเตือนและบัญชีผู้ใช้อยู่บนแถบด้านบน",
        ),
        images: [
          slide("betask/3-after-notif.png", "A notification in the header, clear of the booking rows.", "การแจ้งเตือนที่แถบด้านบนโดยไม่บังแถวนัดหมาย"),
          slide("betask/4-after-profile.png", "Account settings open from the profile photo.", "เปิดเมนูบัญชีจากรูปโปรไฟล์"),
        ],
      },
      {
        heading: copy("The customer’s side of a booking", "ฝั่งลูกค้าที่จองผ่าน LINE"),
        body: copy(
          "The journey starts when a customer adds the salon on LINE. It follows the booking through the deposit, confirmation and visit, ending with a review.",
          "ลูกค้าเริ่มจากเพิ่มเพื่อนกับร้านใน LINE เลือกคิว จ่ายมัดจำ และยืนยันนัด หลังเข้ารับบริการจึงประเมินความพึงพอใจ",
        ),
        images: [
          slide("betask/5-customer-journey.png", "The journey from adding the salon on LINE to leaving a review.", "ตั้งแต่เพิ่มเพื่อนใน LINE จนถึงประเมินบริการหลังจบงาน"),
        ],
      },
    ],
  },
  "shipnity-case-study": {
    lead: copy(
      "What happens between printing an order list and handing the last parcel to the courier?",
      "จากรายการออเดอร์บนจอถึงกล่องสุดท้ายที่ส่งให้ขนส่ง ร้านต้องทำอะไรบ้าง?",
    ),
    role: copy(
      "Prototyped the desktop and mobile screens for preparing shipments and recording courier pickup.",
      "สร้าง Prototype สำหรับ Desktop และ Mobile ครอบคลุมตั้งแต่การเตรียมรายการส่งจนถึงการเก็บหลักฐานรับพัสดุ",
    ),
    tools: ["Figma"],
    sections: [
      {
        heading: copy("Prepare the batch on a computer", "จัดรายการบนคอมพิวเตอร์"),
        body: copy(
          "Staff used to copy orders into Excel to check parcels before pickup. In the prototype, they select orders from the table, review the batch on a computer and continue on a phone.",
          "เดิมร้านต้องคัดลอกออเดอร์ลง Excel เพื่อเช็กของก่อนส่ง ใน Prototype พนักงานเลือกออเดอร์จากตาราง ตรวจรายการบนคอมพิวเตอร์ แล้วใช้มือถือเช็กพัสดุที่จุดส่งของ",
        ),
        images: [
          slide("shipnity/1-before-comparison.png", "The original table with repeated controls marked for review.", "ตารางเดิมและจุดที่มีข้อมูลหรือปุ่มซ้ำกัน"),
          slide("shipnity/2-web-orders.png", "Selecting a single order or a group in the new table.", "เลือกออเดอร์เดียวหรือหลายรายการจากตารางใหม่"),
          slide("shipnity/3-web-export-modal.png", "The desktop summary sends staff to the phone for the signature.", "หน้าสรุปบนคอมแนะนำให้ใช้มือถือเก็บลายเซ็น"),
        ],
      },
      {
        heading: copy("Check each parcel at the door", "สแกนพัสดุและเซ็นรับตรงจุดส่งของ"),
        body: copy(
          "Staff scan the QR code on each parcel, then hand the phone to the courier. The signature field lets the courier sign directly on the screen.",
          "พนักงานร้านใช้มือถือสแกน QR Code บนกล่องทีละใบ เมื่อตรวจครบแล้วก็ส่งมือถือให้พนักงานขนส่งเซ็นรับบนหน้าจอ",
        ),
        images: [
          slide("shipnity/4-mobile-screens.png", "The mobile dispatch list and parcel checks.", "รายการส่งของและขั้นตอนตรวจพัสดุบนมือถือ"),
          slide("shipnity/5-mobile-signature.png", "The courier signs directly on the phone.", "หน้าจอที่พนักงานขนส่งเซ็นรับบนมือถือ"),
        ],
      },
      {
        heading: copy("If a parcel comes back", "ถ้าพัสดุถูกตีกลับ"),
        body: copy(
          "If a parcel comes back, staff can open the order on either device to see the tracking history and the reason for the return.",
          "เมื่อพัสดุตีกลับ พนักงานเปิดรายละเอียดออเดอร์เพื่อดูประวัติการขนส่งและสาเหตุที่ตีกลับได้ทั้งบนคอมพิวเตอร์และมือถือ",
        ),
        images: [
          slide("shipnity/6-tracking-return.png", "Tracking history and a return reason on desktop and mobile.", "ประวัติการขนส่งและสาเหตุที่ตีกลับบนคอมและมือถือ"),
        ],
      },
    ],
  },
  "steelx-landing": {
    lead: copy(
      "How can a steel supplier show both the stock it sells and the work it can do with it?",
      "จะโชว์ทั้งชนิดเหล็กที่ขายและงานแปรรูปที่รับทำในหน้าเดียวได้อย่างไร?",
    ),
    role: copy(
      "Designed light and dark desktop layouts in Figma and selected the type and photography for each section.",
      "ออกแบบหน้าเว็บสำหรับจอคอมพิวเตอร์ใน Figma ทั้ง Light Mode และ Dark Mode พร้อมเลือกตัวอักษรและภาพประกอบแต่ละส่วน",
    ),
    tools: ["Figma"],
    sections: [
      {
        heading: copy("Light and dark studies", "ลองจัดภาพกับตัวอักษรบนพื้นสว่างและมืด"),
        body: copy(
          "Large outlined headings separate the sections. Close-up photographs show the edges of steel beams and the curves of rolled steel.",
          "หัวข้อขนาดใหญ่แบบเส้นขอบช่วยแบ่งเนื้อหาแต่ละส่วน ภาพถ่ายระยะใกล้แสดงรายละเอียดของเหล็ก ตั้งแต่ขอบเหล็กรูปพรรณไปจนถึงผิวโค้งของเหล็กม้วน",
        ),
        images: [slide("steelx/1-showcase.png", "Light and dark layouts for SteelX.", "หน้าจอ SteelX บนพื้นหลังสว่างและมืด")],
      },
      {
        heading: copy("Products first, then processing", "ดูสินค้าก่อน แล้วค่อยดูบริการแปรรูป"),
        body: copy(
          "The full page introduces the supplier, shows the steel products and then moves on to processing services. A map and contact details close the page for buyers planning an enquiry.",
          "หน้าเว็บเริ่มจากแนะนำบริษัท ตามด้วยประเภทเหล็กที่มีขายและบริการแปรรูป ส่วนท้ายวางแผนที่กับข้อมูลติดต่อไว้ด้วยกันสำหรับคนที่ต้องการสอบถาม",
        ),
        images: [slide("steelx/2-desktop-light.png", "The full desktop layout in the light theme.", "หน้าเว็บฉบับเต็มใน Light Mode", 1200, 3535)],
      },
    ],
  },
};
