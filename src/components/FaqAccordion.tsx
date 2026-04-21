"use client";

import { useState } from "react";

export type FaqItem = {
  q: string;
  a: string;
};

export type FaqCategory = {
  title: string;
  icon: React.ReactNode;
  items: FaqItem[];
};

export default function FaqAccordion({ categories }: { categories: FaqCategory[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="space-y-10">
      {categories.map((cat, catIdx) => (
        <div key={catIdx}>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-water-50 w-10 h-10 rounded-xl flex items-center justify-center">
              {cat.icon}
            </div>
            <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">
              {cat.title}
            </h2>
          </div>
          <div className="space-y-2">
            {cat.items.map((item, i) => {
              const id = `${catIdx}-${i}`;
              const isOpen = open === id;
              return (
                <div
                  key={id}
                  className={`bg-white rounded-xl border transition-all ${
                    isOpen ? "border-water-300 shadow-md shadow-water-100" : "border-gray-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : id)}
                    className="w-full flex items-center justify-between gap-4 p-4 md:p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-gray-900 text-sm md:text-base">
                      {item.q}
                    </span>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      className={`flex-shrink-0 text-water-600 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  {isOpen && (
                    <div className="px-4 md:px-5 pb-4 md:pb-5 text-sm md:text-base text-gray-600 leading-relaxed whitespace-pre-line border-t border-gray-100 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
