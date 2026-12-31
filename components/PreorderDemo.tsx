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
  { handle: "@demo", number: "042", step: 2, batch: 1, amount: 450, item: copy("Tote bag", "กระเป๋าผ้า") },
  { handle: "@demo", number: "043", step: 1, batch: 2, amount: 220, item: copy("Keyring", "พวงกุญแจ") },
  { handle: "@sample", number: "044", step: 0, batch: 2, amount: 350, item: copy("Mug", "แก้วน้ำ") },
];

export default function PreorderDemo() {
  const { language } = useLanguage();
  const th = language === "th";
  const [orders, setOrders] = useState(examples);
  const [input, setInput] = useState(examples[0].handle);
  const [query, setQuery] = useState<string | null>(input);
  const [batch, setBatch] = useState("");
  const matches = orders.filter(({ handle }) => handle === query);
  const batches = [...new Set(matches.map((order) => order.batch))];
  const visible = matches.filter((order) => !batch || String(order.batch) === batch);

  return (
    <div className="demo">
      <p className="demo-note">
        <strong>{th ? "ตัวอย่างจำลองด้วยข้อมูลสมมติ" : "Interactive example with fictional orders"}</strong>
        {th
          ? "ลองเลือกรอบส่งของ @demo หรือค้นหา @sample แล้วเปลี่ยนสถานะในตารางจำลอง ข้อมูลในเดโมแยกจากร้านจริง"
          : "Filter shipments for @demo or search for @sample. Change a status in the sample sheet to see the result. All changes stay on this page."}
      </p>
      <div className="demo-views">
        <div className="shop">
          <h3><Sheet size={19} aria-hidden="true" /> {th ? "ตารางของร้าน" : "Shop spreadsheet"}</h3>
          <table>
            <thead>
              <tr>
                <th scope="col">{th ? "ออเดอร์" : "Order"}</th>
                <th scope="col">{th ? "สถานะ" : "Status"}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(({ handle, step, number }) => (
                <tr key={number}>
                  <th scope="row">#{number}<br />{handle}</th>
                  <td>
                    <select
                      value={step}
                      aria-label={`${th ? "สถานะของ" : "Status for"} #${number} ${handle}`}
                      onChange={(event) => {
                        const next = Number(event.target.value);
                        setOrders((rows) => rows.map((row) => row.number === number ? { ...row, step: next } : row));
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
          <label htmlFor="handle">{th ? "ชื่อบัญชี X ที่ใช้สั่งซื้อ" : "X handle used for this order"}</label>
          <div className="search-row">
            <input id="handle" type="search" autoComplete="off" autoCapitalize="none" spellCheck={false}
              value={input} maxLength={30} placeholder="@demo" onChange={(e) => {
                setInput(e.target.value);
                setQuery(null);
                setBatch("");
              }} />
            <button type="submit" className="button primary">
              <Search size={16} aria-hidden="true" /> {th ? "ค้นหา" : "Search"}
            </button>
          </div>
          {batches.length > 1 && (
            <label className="batch-filter">
              {th ? "รอบส่งกลับไทย" : "Shipment to Thailand"}
              <select value={batch} onChange={(event) => setBatch(event.target.value)}>
                <option value="">{th ? "ทุกรอบ" : "All batches"}</option>
                {batches.map((id) => (
                  <option key={id} value={id}>{th ? "รอบที่" : "Batch"} {id}</option>
                ))}
              </select>
            </label>
          )}
          <div className="order-result" role="status" aria-atomic="true">
            {visible.map((order) => (
              <div key={order.number}>
                <p>#{order.number} · {order.item[language]} · {th ? "รอบที่" : "Batch"} {order.batch}</p>
                <strong>{steps[order.step][language]}</strong>
                <span>{th ? "ยอดชำระ" : "Payment amount"} ฿{order.amount}</span>
              </div>
            ))}
            {query !== null && matches.length === 0 && (
              <p>{th ? "ไม่พบออเดอร์ในตัวอย่าง ลองใช้ @demo หรือ @sample" : "No matching sample order. Try @demo or @sample."}</p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
