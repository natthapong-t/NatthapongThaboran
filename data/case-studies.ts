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
      "How do you change the systems behind an app people need to clock in every morning?",
      "เปลี่ยนระบบหลังบ้านอย่างไรให้พนักงานยังลงเวลาได้ทุกเช้า?",
    ),
    role: copy(
      "I took over the design of Astaffs, rebuilt its interface in Flutter and developed the new services behind it.",
      "ผมรับช่วงต่อ Astaffs มาออกแบบหน้าจอใหม่ พัฒนาส่วนที่พนักงานใช้ด้วย Flutter และทำบริการหลังบ้านชุดใหม่",
    ),
    links: [{ label: copy("View on Google Play", "ดูบน Google Play"), href: "https://play.google.com/store/apps/details?id=tech.baac.hrit.baacastaffs&hl=th" }],
    tools: ["Figma", "Flutter", "Dart", "C#", ".NET Core"],
    sections: [
      {
        heading: copy("Clocking in comes first", "เปิดแอปมาเพื่อลงเวลา"),
        body: copy(
          "BAAC’s HR app supports over 20,000 employees across Thailand. On the home screen, the clock-in button sits above the shortcuts. Someone arriving at work can clock in straight away, while leave requests and announcements have their own places below.",
          "Astaffs รองรับพนักงาน ธ.ก.ส. กว่า 20,000 คนทั่วประเทศ บนหน้าหลักผมวางปุ่มลงเวลาไว้เหนือเมนูอื่น พอมาถึงที่ทำงานก็ลงเวลาได้เลย ส่วนการยื่นลาและอ่านข่าวมีทางเข้าแยกอยู่ด้านล่าง",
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
        heading: copy("When to switch the backend", "แอปกับระบบหลังบ้านเปิดใช้คนละช่วง"),
        body: copy(
          "The redesigned app is already in use. I’ve tested the new .NET Core services with it. The remaining decision is when to switch the app over, taking employees’ clock-in times into account.",
          "แอปที่ผมออกแบบใน Figma และเขียนด้วย Flutter เปิดใช้แล้ว ส่วนบริการ .NET Core ชุดใหม่ทดสอบกับแอปแล้ว ขั้นต่อไปคือตกลงช่วงเวลาสลับระบบให้ไม่กระทบการลงเวลาของพนักงาน",
        ),
        extra: "rollout",
      },
    ],
  },
  "nayoo-wasadudee": {
    lead: copy(
      "Two homes cost about the same. How can a buyer tell what each one is built with?",
      "บ้านสองหลังราคาใกล้กัน ใช้วัสดุต่างกันตรงไหน?",
    ),
    role: copy(
      "I interviewed five groups, tested six layouts and designed Wasadu Dee for NaYoo’s property listings.",
      "ผมสัมภาษณ์คน 5 กลุ่ม ทดสอบแบบร่าง 6 แบบ และออกแบบฟีเจอร์วัสดุดีบนเว็บน่าอยู่",
    ),
    tools: ["Figma", "Auto Layout", "LINE Official Account"],
    sections: [
      {
        heading: copy("Finding the material and the brand", "ถ้าอยากรู้เรื่องหลังคา ควรดูตรงไหน?"),
        body: copy(
          "I spoke with NaYoo users, experienced homebuilders, contractors, developers and staff at building supply stores. When comparing similar homes, buyers wanted to know both the material and its brand. I tested ways to present that information and grouped it by type of work so people could start with the part of the house they cared about.",
          "ผมคุยกับผู้ใช้เว็บน่าอยู่ คนที่เคยสร้างบ้าน ผู้รับเหมา เจ้าของโครงการ และทีมร้านวัสดุก่อสร้าง คนซื้อบ้านอยากรู้ทั้งชนิดและยี่ห้อของวัสดุ หลังทดสอบแบบร่าง ผมจึงแบ่งวัสดุเป็นหมวดตามงานก่อสร้าง ใครอยากเทียบหลังคาก็เปิดดูเฉพาะส่วนนั้นได้",
        ),
        images: [
          slide("nayoo/1-wireframes-section.png",
            "Six ways to arrange materials on a property page. I tried both rows and compact groups of images.",
            "แบบร่าง 6 แบบของส่วนวัสดุในหน้ารายละเอียดบ้าน ลองทั้งการเรียงเป็นแถวและจัดเป็นกลุ่มภาพ"),
          slide("nayoo/3-ui-detail.png",
            "The final view groups items by construction trade and pairs each photo with the material and brand.",
            "หน้าที่เลือกใช้แยกหมวดตามประเภทงานก่อสร้าง วางชื่อวัสดุและยี่ห้อไว้กับรูป"),
        ],
      },
      {
        heading: copy("A clue before opening a listing", "รู้ตั้งแต่หน้ารวมว่าบ้านหลังไหนมีข้อมูลวัสดุ"),
        body: copy(
          "A listing card already shows a photo, price and location. I tried several positions for a small Wasadu Dee label, then placed it near the top so buyers could spot homes with material details before opening them.",
          "บนการ์ดบ้านมีทั้งภาพ ราคา และทำเลอยู่แล้ว ผมลองวางป้ายวัสดุดีหลายตำแหน่ง ก่อนเลือกไว้ด้านบนเพื่อให้คนซื้อเห็นว่าบ้านหลังไหนมีรายละเอียดวัสดุให้เปิดดูต่อ",
        ),
        images: [
          slide("nayoo/2-wireframes-cards.png", "Testing the position of the label on six listing cards.", "ตำแหน่งป้ายวัสดุดีบนการ์ดบ้านทั้ง 6 แบบ"),
          slide("nayoo/4-ui-listing.png", "The selected label alongside nearby listings.", "การ์ดที่เลือกใช้เมื่อวางเทียบกับโครงการอื่นในหน้ารวม"),
        ],
      },
      {
        heading: copy("From Figma to the rest of NaYoo", "ส่งต่อแบบให้ทีมพัฒนา"),
        body: copy(
          "I prepared reusable components and layout rules in Figma for the web team. I also designed the menus and property messages that agents use on LINE.",
          "ผมเตรียมคอมโพเนนต์และกติกาการจัดวางใน Figma ให้ทีมเว็บใช้ต่อ และออกแบบเมนูกับข้อความแนะนำโครงการสำหรับนายหน้าบน LINE",
        ),
        images: [
          slide("nayoo/5-design-system.png", "Type, colours and component variants in the design system.", "ตัวอักษร สี และรูปแบบของคอมโพเนนต์ในชุดออกแบบ"),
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
      "I designed the website, from the navigation and page layout to the colours and illustrations used across the homepage.",
      "ผมออกแบบเว็บไซต์ตั้งแต่เมนูและลำดับเนื้อหา ไปจนถึงการเลือกสีและภาพประกอบบนหน้าแรก",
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
          "Whale Services handles AC cleaning, renovation and after-sales support. I used those three service names in the main menu. For visitors still deciding, I paired each service with a photo and a short description further down the page.",
          "ผมใช้ชื่อล้างแอร์ รีโนเวท และบริการหลังการขายเป็นเมนูหลัก คนที่รู้ว่าจะจ้างทำอะไรเลือกได้เลย ส่วนคนที่ยังดูอยู่ เลื่อนลงมาเจอรูปและคำอธิบายงานของแต่ละทีม",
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
      "Could customers check their pre-orders without asking the shop for an update each time?",
      "ลูกค้าจะเช็กพรีออเดอร์เองได้ไหม โดยที่ร้านยังใช้ตารางเดิม?",
    ),
    role: copy(
      "I built a lookup page using the order records the shop already kept in Google Sheets.",
      "ผมทำหน้าค้นหาออเดอร์โดยใช้ข้อมูลที่ร้านบันทึกอยู่แล้วใน Google Sheets",
    ),
    tools: ["Google Sheets"],
    sections: [
      {
        heading: copy("One update, two views", "ร้านอัปเดตครั้งเดียว ลูกค้าเช็กเองได้"),
        body: copy(
          "The shop was already keeping track of orders in a spreadsheet. Every status question meant looking up a row and replying by message. I connected a web page to the sheet so customers could enter the social handle they ordered with and see the current status.",
          "ร้านจดออเดอร์ไว้ในตารางอยู่แล้ว แต่ทุกครั้งที่มีคนทักมาถามก็ต้องไล่หาแถวแล้วตอบแชต ผมเลยทำหน้าเว็บให้ลูกค้ากรอกชื่อบัญชีที่ใช้สั่งซื้อ เพื่อดูสถานะที่ร้านอัปเดตไว้ในตาราง",
        ),
        extra: "tracker",
      },
      {
        heading: copy("What stayed the same for the shop", "ร้านยังทำงานแบบเดิม"),
        body: copy(
          "The shop owner can keep editing the same sheet throughout the day. There’s no second dashboard to update. The customer only needs a way to look up an order.",
          "เจ้าของร้านยังแก้สถานะในไฟล์เดิมได้ตลอดวัน ไม่ต้องกรอกข้อมูลซ้ำในระบบจัดการอีกตัว ฝั่งลูกค้าใช้แค่หน้าค้นหาออเดอร์",
        ),
      },
    ],
  },
  "company-profile-website": {
    lead: copy(
      "Some visitors need insurance. Others already have a claim number in hand.",
      "บางคนเข้ามาหาประกัน บางคนมีเลขเคลมอยู่ในมือแล้ว",
    ),
    role: copy(
      "I designed the iCare homepage in Figma and built the responsive site in Next.js and TypeScript.",
      "ผมออกแบบหน้าแรกใน Figma และพัฒนาเว็บด้วย Next.js กับ TypeScript ให้ใช้ได้ทั้งบนมือถือและคอมพิวเตอร์",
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
          "I placed the button for finding insurance above a separate claim lookup field. Further down, the page groups products by what they protect, from a car or home to cargo in transit.",
          "ผมวางปุ่มค้นหาประกันไว้เหนือช่องค้นหาด้วยเลขรับแจ้งเคลม ถัดลงมาเป็นหมวดสินค้าที่แยกตามสิ่งที่ต้องการคุ้มครอง ตั้งแต่รถ บ้าน ไปจนถึงสินค้าระหว่างขนส่ง",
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
      "For this design exercise I reworked the appointment table and mapped a booking from LINE to the salon.",
      "ผมลองออกแบบตารางนัดหมายใหม่ แล้ววาดเส้นทางของลูกค้าตั้งแต่จองผ่าน LINE ไปจนถึงเข้ารับบริการที่ร้าน",
    ),
    tools: ["Figma"],
    sections: [
      {
        heading: copy("One search box, with counts in the filter", "รวมช่องค้นหาและย้ายจำนวนไปไว้กับสถานะ"),
        body: copy(
          "The old screen had two search fields and five separate totals. In my prototype there’s one search field. Opening the status filter shows how many bookings each choice will return.",
          "หน้าจอเดิมมีช่องค้นหา 2 จุดและกล่องยอดนัดหมายอีก 5 กล่อง ในต้นแบบผมรวมช่องค้นหาเป็นจุดเดียว แล้วให้ตัวกรองแสดงจำนวนนัดของแต่ละสถานะก่อนเลือก",
        ),
        layout: "compare",
        images: [
          slide("betask/1-before.jpg",
            "Before. Two search fields sit below a row of totals. Open the image to see the full table.",
            "ก่อนปรับ มีช่องค้นหาสองจุดใต้ยอดสรุป เปิดภาพเพื่อดูตารางเต็ม",
            1600, 1458),
          slide("betask/2-after-filter.png",
            "Prototype. The status filter opens inside the table controls and lists the counts.",
            "ต้นแบบที่ปรับแล้ว ตัวกรองสถานะอยู่ในแถวเดียวกับตัวกรองอื่นและแสดงจำนวนในรายการ"),
        ],
      },
      {
        heading: copy("Making room for the appointments", "เหลือพื้นที่ให้ข้อมูลนัดหมาย"),
        body: copy(
          "I moved repeated actions into a menu on each row and added checkboxes for working on several bookings together. Notifications and account settings stay in the top bar.",
          "ผมเก็บปุ่มที่ซ้ำทุกแถวไว้ในเมนูของแต่ละนัด และเพิ่มช่องให้เลือกจัดการหลายรายการพร้อมกัน ส่วนการแจ้งเตือนกับบัญชีผู้ใช้อยู่บนแถบด้านบน",
        ),
        images: [
          slide("betask/3-after-notif.png", "A notification in the header, clear of the booking rows.", "การแจ้งเตือนที่แถบด้านบนโดยไม่บังแถวนัดหมาย"),
          slide("betask/4-after-profile.png", "Account settings open from the profile photo.", "เปิดเมนูบัญชีจากรูปโปรไฟล์"),
        ],
      },
      {
        heading: copy("The customer’s side of a booking", "ฝั่งลูกค้าที่จองผ่าน LINE"),
        body: copy(
          "I mapped the steps a customer takes to book, pay a deposit and confirm the appointment. A next pass would replace the repeated “Home / Home” breadcrumb with “Appointments / Booking list” and use the same status names in the filter and table.",
          "ผมไล่ขั้นตอนตั้งแต่ลูกค้าจองคิว จ่ายมัดจำ ไปจนถึงยืนยันนัด ถ้าปรับต้นแบบต่อ ผมจะเปลี่ยน “Home / Home” เป็น “นัดหมาย / รายการนัดหมาย” และใช้ชื่อสถานะให้ตรงกันทั้งในตัวกรองและตาราง",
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
      "I prototyped the steps on desktop and mobile, from preparing a batch to recording who picked it up.",
      "ผมทำต้นแบบบนคอมพิวเตอร์และมือถือ ตั้งแต่เตรียมรายการส่งไปจนถึงเก็บหลักฐานว่าใครมารับพัสดุ",
    ),
    tools: ["Figma"],
    sections: [
      {
        heading: copy("Prepare the batch on a computer", "จัดรายการบนคอมพิวเตอร์"),
        body: copy(
          "In the original workflow, staff copied order details to Excel to check parcels against the courier’s list. My prototype lets them select orders in the table and review a single dispatch list before moving to a phone.",
          "เดิมร้านต้องคัดลอกออเดอร์ลง Excel เพื่อเช็กของก่อนส่ง ผมลองให้พนักงานเลือกออเดอร์จากตารางแล้วตรวจรายการที่จะส่งในหน้าสรุป จากนั้นค่อยไปทำต่อบนมือถือ",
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
          "On the phone, the shop can scan a QR code on each parcel and hand the screen to the courier. The signature field opens a drawing area, so I’d change “Upload signature” to “Ask the courier to sign” and label the final action “Save signature”.",
          "พนักงานใช้มือถือสแกน QR Code บนกล่องแล้วส่งหน้าจอให้ขนส่งเซ็น ปุ่มในต้นแบบเขียนว่า “อัปโหลดลายเซ็น” แต่กดแล้วเปิดพื้นที่ให้เขียน ผมจึงอยากเปลี่ยนเป็น “ให้ขนส่งเซ็นรับ” แล้วใช้ “บันทึกลายเซ็น” เป็นปุ่มยืนยัน",
        ),
        images: [
          slide("shipnity/4-mobile-screens.png", "The mobile dispatch list and parcel checks.", "รายการส่งของและขั้นตอนตรวจพัสดุบนมือถือ"),
          slide("shipnity/5-mobile-signature.png", "The courier signs directly on the phone.", "หน้าจอที่พนักงานขนส่งเซ็นรับบนมือถือ"),
        ],
      },
      {
        heading: copy("If a parcel comes back", "ถ้าพัสดุถูกตีกลับ"),
        body: copy(
          "I put the return reason and tracking events inside the order details on both devices. This shows how the proposed flow handles a return. It hasn’t been measured in a live shop.",
          "ผมวางเหตุผลที่ตีกลับกับประวัติการขนส่งไว้ในรายละเอียดออเดอร์ทั้งสองอุปกรณ์ ทั้งหมดนี้เป็นข้อเสนอในต้นแบบ ยังไม่มีผลวัดจากการใช้งานจริงของร้าน",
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
      "I explored the visual direction and designed light and dark desktop layouts in Figma.",
      "ผมทดลองเลือกภาพ ตัวอักษร และจัดหน้าเว็บสำหรับจอคอมพิวเตอร์ทั้งธีมสว่างและมืดใน Figma",
    ),
    tools: ["Figma"],
    sections: [
      {
        heading: copy("Light and dark studies", "ลองจัดภาพกับตัวอักษรบนพื้นสว่างและมืด"),
        body: copy(
          "I used large outlined letters to mark the main sections. Product photographs carry most of the detail, from the edges of a steel beam to the curve of a coil.",
          "ผมใช้ตัวอักษรเส้นขอบขนาดใหญ่แยกแต่ละส่วน แล้วให้ภาพสินค้าเล่ารายละเอียดของวัสดุ ทั้งขอบเหล็กรูปพรรณและผิวโค้งของเหล็กม้วน",
        ),
        images: [slide("steelx/1-showcase.png", "Light and dark layouts for SteelX.", "หน้าจอ SteelX บนพื้นหลังสว่างและมืด")],
      },
      {
        heading: copy("Products first, then processing", "ดูสินค้าก่อน แล้วค่อยดูบริการแปรรูป"),
        body: copy(
          "The full page introduces the supplier, shows the steel products and then moves on to processing services. A map and contact details close the page for buyers planning an enquiry.",
          "หน้าเว็บเริ่มจากแนะนำบริษัท ตามด้วยประเภทเหล็กที่มีขายและบริการแปรรูป ส่วนท้ายวางแผนที่กับข้อมูลติดต่อไว้ด้วยกันสำหรับคนที่ต้องการสอบถาม",
        ),
        images: [slide("steelx/2-desktop-light.png", "The full desktop layout in the light theme.", "หน้าเว็บฉบับเต็มในธีมสว่าง", 1200, 3535)],
      },
    ],
  },
};
