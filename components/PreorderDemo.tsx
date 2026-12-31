"use client";

import { useState } from "react";
import { Search, Sheet } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { copy } from "@/lib/types";

const steps = [
  copy("Order confirmed", "รับออเดอร์แล้ว"),
  copy("Packing", "กำลังแพ็ก"),
  copy("Shipped", "จัดส่งแล้ว"),
];

const examples = [
  { handle: "@demo", number: "042", step: 2 },
  { handle: "@sample", number: "043", step: 0 },
];

export default function PreorderDemo() {
  const { language } = useLanguage();
  const th = language === "th";
  const [orders, setOrders] = useState(examples);
  const [input, setInput] = useState(examples[0].handle);
  const [query, setQuery] = useState<string | null>(input);
  const order = orders.find(({ handle }) => handle === query);

  return (
    <div className="demo">
      <p className="demo-note">
        <strong>{th ? "ตัวอย่างจำลองด้วยข้อมูลสมมติ" : "Interactive example with fictional orders"}</strong>
        {th
          ? "ลองเปลี่ยนสถานะในตาราง แล้วค้นหาด้วย @demo หรือ @sample ข้อมูลอยู่ในหน้านี้เท่านั้น"
          : "Change a status, then search for @demo or @sample. Changes stay on this page."}
      </p>
      <div className="demo-views">
        <div className="shop">
          <h3><Sheet size={19} aria-hidden="true" /> {th ? "ตารางของร้าน" : "Shop spreadsheet"}</h3>
          <table>
            <thead>
              <tr>
                <th scope="col">{th ? "บัญชีลูกค้า" : "Buyer"}</th>
                <th scope="col">{th ? "สถานะ" : "Status"}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(({ handle, step }) => (
                <tr key={handle}>
                  <th scope="row">{handle}</th>
                  <td>
                    <select
                      value={step}
                      aria-label={`${th ? "สถานะของ" : "Status for"} ${handle}`}
                      onChange={(event) => {
                        const next = Number(event.target.value);
                        setOrders((rows) => rows.map((row) => row.handle === handle ? { ...row, step: next } : row));
                      }}
                    >
                      {steps.map((label, i) => <option key={label.en} value={i}>{label[language]}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <form className="lookup" onSubmit={(event) => {
          event.preventDefault();
          const handle = input.trim().toLowerCase();
          setQuery(handle.startsWith("@") ? handle : `@${handle}`);
        }}>
          <h3>{th ? "หน้าเช็กสถานะของลูกค้า" : "Customer lookup"}</h3>
          <label htmlFor="handle">{th ? "ชื่อบัญชีที่ใช้สั่งซื้อ" : "Account used for this order"}</label>
          <div className="search-row">
            <input id="handle" type="search" autoComplete="off" autoCapitalize="none" spellCheck={false}
              value={input} maxLength={30} placeholder="@demo" onChange={(e) => {
                setInput(e.target.value);
                setQuery(null);
              }} />
            <button type="submit" className="button primary">
              <Search size={16} aria-hidden="true" /> {th ? "ค้นหา" : "Search"}
            </button>
          </div>
          <div className="order-result" role="status" aria-atomic="true">
            {order ? (
              <>
                <p>{th ? "ออเดอร์" : "Order"} #{order.number} · {order.handle}</p>
                <strong>{steps[order.step][language]}</strong>
              </>
            ) : query !== null && (
              <p>{th ? "ไม่พบออเดอร์ในตัวอย่าง ลองใช้ @demo หรือ @sample" : "No matching sample order. Try @demo or @sample."}</p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
