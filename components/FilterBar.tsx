"use client";

import { useLanguage } from "@/context/LanguageContext";
import { labels } from "@/data/translations";
import type { Localized } from "@/lib/types";

interface FilterProps<Key extends string> {
  label: string;
  options: Record<Key, Localized>;
  value: Key | "all";
  onChange: (value: Key | "all") => void;
  count: number;
}

export default function FilterBar<Key extends string>({ label, options, value, onChange, count }: FilterProps<Key>) {
  const { language } = useLanguage();
  const filters: (Key | "all")[] = ["all", ...Object.keys(options) as Key[]];
  return (
    <div className="filters" role="group" aria-label={label}>
      {filters.map((filter) => (
        <button
          key={filter} type="button" aria-pressed={value === filter}
          onClick={() => onChange(filter)}
        >
          {(filter === "all" ? labels.all : options[filter])[language]}
        </button>
      ))}
      <span className="sr-only" role="status">
        {language === "th" ? `พบ ${count} รายการ` : `${count} ${count === 1 ? "result" : "results"}`}
      </span>
    </div>
  );
}
