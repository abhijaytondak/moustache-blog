"use client";

import { categories } from "@/lib/data";

interface CategoryFilterProps {
  active: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-2 scrollbar-none -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap"
      role="tablist"
      aria-label="Filter by category"
    >
      {categories.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            role="tab"
            aria-selected={isActive}
            className={`whitespace-nowrap text-[13px] font-medium px-4 py-2.5 rounded-full transition-all duration-200 shrink-0 ${
              isActive
                ? "bg-black text-white shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
                : "bg-white text-black/50 border border-black/8 hover:border-black/20 hover:text-black"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
