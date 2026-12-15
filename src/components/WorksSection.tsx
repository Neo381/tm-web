"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import type { WorkItem } from "@/lib/microcms";

interface WorksSectionProps {
  items: WorkItem[];
}

export function WorksSection({ items }: WorksSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("すべて");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["すべて", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "すべて") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <section
      id="works"
      className="navy-surface bg-navy py-20 text-on-navy sm:py-28"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[42rem]">
            <h2 className="text-[clamp(1.75rem,2.8vw,2.375rem)] font-bold leading-[1.25] tracking-[-0.02em] text-on-navy">
              施工実績
            </h2>
            <p className="jp-phrase mt-4 text-base leading-[1.8] text-on-navy-muted">
              秋田県内各地で手掛けたイベント設営、音響・照明、式典運営の現場記録です。
            </p>
          </div>

          <div
            role="group"
            aria-label="施工実績のカテゴリ絞り込み"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-10 cursor-pointer rounded-[var(--radius-sm)] border px-4 py-2 text-[0.875rem] font-medium transition-colors duration-150 ${
                    active
                      ? "border-paper bg-paper text-navy"
                      : "border-line-navy bg-navy-elevated text-on-navy-muted hover:border-on-navy-muted hover:text-on-navy"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((work) => (
              <m.article
                key={work.id}
                layout="position"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-line-navy bg-navy-elevated"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                  <Image
                    src={work.thumbnail.url}
                    alt={work.thumbnail.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-on-navy-muted">
                    <span className="rounded-[var(--radius-sm)] border border-line-navy bg-navy px-2.5 py-0.5 font-medium text-on-navy">
                      {work.category}
                    </span>
                    <div className="flex items-center gap-3">
                      {work.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{work.location}</span>
                        </span>
                      )}
                      {work.eventDate && (
                        <span className="font-num">{work.eventDate}</span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-3.5 text-[1.1875rem] font-bold leading-snug text-on-navy">
                    {work.title}
                  </h3>

                  {work.summary && (
                    <p className="jp-phrase mt-3 text-[0.9375rem] leading-[1.8] text-on-navy-muted">
                      {work.summary}
                    </p>
                  )}

                  {work.scopes.length > 0 && (
                    <ul
                      className="mt-auto flex flex-wrap gap-2 pt-5"
                      aria-label={`${work.title}の担当範囲`}
                    >
                      {work.scopes.map((scope) => (
                        <li
                          key={scope}
                          className="rounded-[var(--radius-sm)] border border-line-navy px-2.5 py-1 text-[0.8125rem] text-on-navy"
                        >
                          {scope}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </m.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
