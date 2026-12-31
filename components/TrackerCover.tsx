"use client";

import { useLanguage } from "@/context/LanguageContext";

// Illustration using fictional shop data.
export default function TrackerCover() {
  const th = useLanguage().language === "th";
  return (
    <svg className="tracker-cover" viewBox="0 0 800 450" aria-hidden="true">
      <rect width="800" height="450" fill="#e9e5fb" />
      <g transform="translate(62 92) rotate(-5 166 133)">
        <rect x="0" y="6" width="389" height="258" rx="14" fill="#d3cdec" />
        <rect width="389" height="258" rx="14" fill="white" />
        <path fill="#166342" d="M0 14Q0 0 14 0H375Q389 0 389 14V56H0Z" />
        <g stroke="#fff" strokeWidth="2" fill="none">
          <rect x="22" y="17" width="23" height="22" rx="2" />
          <path d="M22 24H45M22 31H45M30 24V39" />
        </g>
        <text x="58" y="36" fill="#fff" fontWeight="600" fontSize="21">Google Sheets</text>
        <rect y="56" width="389" height="36" fill="#f0f4f2" />
        <rect y="141" width="389" height="49" fill="#e2f5e8" />
        <path d="M0 92H389M0 141H389M0 190H389M0 239H389M43 56V258M202 56V258" stroke="#c9d9d1" />
        <g fill="#526b61" fontSize="16" textAnchor="middle">
          <text x="122" y="80">A</text><text x="288" y="80">B</text>
          <text x="22" y="123">1</text><text x="22" y="172">2</text><text x="22" y="221">3</text>
        </g>
        <g fill="#193d32" fontSize="20" fontWeight="600">
          <text x="58" y="123">{th ? "ลูกค้า" : "Buyer"}</text>
          <text x="218" y="123">{th ? "สถานะ" : "Status"}</text>
          <text x="58" y="172">@demo</text>
          <text x="218" y="172">{th ? "จัดส่งแล้ว" : "Shipped"}</text>
        </g>
        <path stroke="#d2dcd8" strokeWidth="10" strokeLinecap="round" d="M63 214H135 M223 214H301" />
      </g>
      <g transform="translate(482 46) rotate(6 123 177)">
        <rect y="7" width="246" height="354" rx="33" fill="#ccc6e7" />
        <rect width="246" height="354" rx="33" fill="#272640" />
        <rect x="8" y="8" width="230" height="338" rx="26" fill="#fff" />
        <rect x="89" y="16" width="68" height="13" rx="7" fill="#272640" />
        <g transform="translate(123 119)">
          <circle r="62" fill="#f1edff" />
          <path d="M-42-19 0-41 42-19 0 3Z" fill="#f5c589" />
          <path d="M-42-19 0 3V49L-42 26Z" fill="#dfa16c" />
          <path d="M42-19 0 3V49L42 26Z" fill="#bc7751" />
          <path d="M-28-26 14-4V12L27 6V-11L-15-33Z" fill="#ffedb4" />
          <path d="M-32 1 -12 11V22L-32 12Z" fill="#fff" />
        </g>
        <g textAnchor="middle">
          <text x="123" y="212" fill="#58536e" fontSize="19">@demo</text>
          <text x="123" y="251" fill="#292151" fontSize="29" fontWeight="700">{th ? "จัดส่งแล้ว" : "Shipped"}</text>
        </g>
        <path d="M46 292H200" stroke="#634aba" strokeWidth="5" />
        {[46, 123, 200].map((x) => (
          <g key={x} transform={`translate(${x} 292)`}>
            <circle r="12" fill="#634aba" />
            <path d="M-5 0 -2 3 5-4" fill="none" stroke="white" strokeWidth="2.5" />
          </g>
        ))}
      </g>
      <path d="M380 290Q403 347 470 307M443 302 472 306 463 332" fill="none" stroke="#493487" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
