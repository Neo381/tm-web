"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

export interface ExpandingCardItem {
  id: string;
  title: string;
  shortScope: string;
  description: string;
  capabilities: string[];
  imgSrc: string;
  imgAlt: string;
  icon: ReactNode;
}

interface ExpandingCardsProps {
  items: ExpandingCardItem[];
  defaultActiveIndex?: number;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
}

export function ExpandingCards({
  items,
  defaultActiveIndex = 0,
  activeIndex: controlledIndex,
  onActiveIndexChange,
}: ExpandingCardsProps) {
  const [internalIndex, setInternalIndex] = useState<number>(defaultActiveIndex);
  const activeIndex = controlledIndex ?? internalIndex;

  const setActiveIndex = (nextIndex: number) => {
    if (controlledIndex === undefined) {
      setInternalIndex(nextIndex);
    }
    onActiveIndexChange?.(nextIndex);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>, index: number) => {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      const nextButton = document.getElementById(`expanding-card-${items[nextIndex].id}`);
      nextButton?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label="事業領域の一覧"
      className="flex w-full flex-col gap-3 lg:h-[520px] lg:flex-row"
    >
      {items.map((item, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={item.id}
            id={`expanding-card-${item.id}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActiveIndex(index)}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            style={{
              flexGrow: isActive ? 5 : 1,
            }}
            className={`group relative flex w-full cursor-pointer overflow-hidden rounded-[var(--radius-md)] border text-left transition-[flex-grow,min-height,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-full lg:min-w-[5.25rem] lg:flex-1 ${
              isActive
                ? "min-h-[380px] border-accent shadow-[var(--shadow-elevated)] lg:min-h-0"
                : "min-h-[82px] border-line-navy/40 shadow-[var(--shadow-subtle)] hover:border-accent lg:min-h-0"
            }`}
          >
            {/* Background photography */}
            <Image
              src={item.imgSrc}
              alt={item.imgAlt}
              fill
              sizes={isActive ? "(max-width: 1024px) 100vw, 55vw" : "(max-width: 1024px) 100vw, 15vw"}
              className={`object-cover transition-transform duration-700 ease-out ${
                isActive ? "scale-100" : "scale-105 group-hover:scale-100"
              }`}
            />

            {/* Navy readability gradient overlay */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-500 ${
                isActive
                  ? "bg-gradient-to-t from-[#061224]/95 via-[#0b1f3a]/72 to-[#0b1f3a]/25"
                  : "bg-[#0b1f3a]/72 group-hover:bg-[#0b1f3a]/62"
              }`}
            />

            {/* Collapsed label on desktop */}
            <div
              aria-hidden={isActive}
              className={`pointer-events-none absolute inset-0 hidden flex-col items-center justify-between p-5 text-on-navy transition-opacity duration-300 lg:flex ${
                isActive ? "opacity-0" : "opacity-100"
              }`}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-white/25 bg-navy/60 text-on-navy">
                {item.icon}
              </span>
              <span
                style={{ writingMode: "vertical-rl" }}
                className="max-h-[340px] truncate text-[0.9375rem] font-semibold tracking-wider text-on-navy"
              >
                {item.title}
              </span>
              <span className="font-num text-[0.8125rem] font-medium text-on-navy-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Collapsed bar on mobile */}
            <div
              aria-hidden={isActive}
              className={`relative z-10 flex w-full items-center justify-between gap-4 px-5 py-4 text-on-navy transition-opacity duration-200 lg:hidden ${
                isActive ? "hidden" : "flex"
              }`}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-white/25 bg-navy/60 text-on-navy">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-base font-bold text-on-navy">
                    {item.title}
                  </span>
                  <span className="block truncate text-[0.8125rem] text-on-navy-muted">
                    {item.shortScope}
                  </span>
                </div>
              </div>
              <span className="font-num shrink-0 text-[0.8125rem] text-on-navy-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Expanded content */}
            <div
              className={`relative z-10 mt-auto flex w-full flex-col justify-end p-6 text-on-navy transition-opacity duration-300 sm:p-8 ${
                isActive
                  ? "opacity-100 delay-150"
                  : "pointer-events-none hidden opacity-0 lg:flex"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-white/25 bg-accent/90 text-white">
                  {item.icon}
                </span>
                <span className="text-[0.875rem] font-medium text-on-navy-muted">
                  {item.shortScope}
                </span>
              </div>

              <h3 className="mt-4 text-[1.375rem] font-bold leading-snug tracking-[-0.015em] text-white sm:text-[1.625rem]">
                {item.title}
              </h3>

              <p className="jp-phrase mt-3 max-w-[36rem] text-[0.9375rem] leading-[1.8] text-on-navy">
                {item.description}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-white/20 pt-4 sm:grid-cols-1">
                {item.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex items-start gap-2 text-[0.875rem] text-on-navy"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8cb8ff]"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </button>
        );
      })}
    </div>
  );
}
