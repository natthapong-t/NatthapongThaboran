"use client";

import Link from "next/link";
import { useEffect, type ComponentProps } from "react";
import { usePathname } from "next/navigation";

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  // Move keyboard navigation along with the viewport without a second jump.
  if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

// Only animate explicit link clicks. Direct URLs and browser history keep
// their normal scroll restoration, including the saved language adjustment.
let pendingSection: string | null = null;

export function usePendingSection() {
  const pathname = usePathname();
  useEffect(() => {
    const id = pendingSection;
    pendingSection = null;
    if (pathname === "/" && id && window.location.hash === "#" + id) {
      scrollToSection(id);
    }
  }, [pathname]);
}

type Props = Omit<ComponentProps<typeof Link>, "href" | "onNavigate" | "scroll"> & {
  href: string;
};

export default function SectionLink({ href, ...props }: Props) {
  return (
    <Link
      {...props}
      href={href}
      scroll={false}
      onNavigate={() => {
        const { pathname, hash } = new URL(href, window.location.href);
        const id = hash.slice(1);
        if (pathname === window.location.pathname) {
          requestAnimationFrame(() => scrollToSection(id));
        } else {
          pendingSection = id;
        }
      }}
    />
  );
}
