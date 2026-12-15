"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  Compass,
  Sliders,
  HardHat,
  Users,
  PenTool,
} from "lucide-react";
import { m } from "motion/react";
import { SERVICES } from "@/data/site-content";
import {
  ExpandingCards,
  type ExpandingCardItem,
} from "@/components/ui/expanding-cards";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  planning: <Compass className="h-5 w-5" aria-hidden="true" />,
  staging: <HardHat className="h-5 w-5" aria-hidden="true" />,
  "audio-lighting": <Sliders className="h-5 w-5" aria-hidden="true" />,
  casting: <Users className="h-5 w-5" aria-hidden="true" />,
  creative: <PenTool className="h-5 w-5" aria-hidden="true" />,
};

export function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const cardItems: ExpandingCardItem[] = SERVICES.map((service) => ({
    id: service.id,
    title: service.title,
    shortScope: service.shortScope,
    description: service.description,
    capabilities: service.capabilities,
    imgSrc: service.image,
    imgAlt: service.imageAlt,
    icon: SERVICE_ICONS[service.id] ?? <Compass className="h-5 w-5" aria-hidden="true" />,
  }));

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (activeIndex + 1) % SERVICES.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (activeIndex - 1 + SERVICES.length) % SERVICES.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = SERVICES.length - 1;
    }

    if (next !== null) {
      event.preventDefault();
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <section id="services" className="bg-canvas py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8">
        <div className="max-w-[44rem]">
          <h2 className="text-[clamp(1.75rem,2.8vw,2.375rem)] font-bold leading-[1.25] tracking-[-0.02em] text-navy">
            事業領域
          </h2>
          <p className="jp-phrase mt-4 text-base leading-[1.8] text-ink-secondary">
            企画・運営から会場施工、音響・照明、サイン製作まで。各タブまたはカードを選ぶと対応範囲の詳細をご覧いただけます。
          </p>
        </div>

        {/* Service selector buttons synced with ExpandingCards below */}
        <div
          role="tablist"
          aria-label="事業領域の切り替えタブ"
          onKeyDown={handleTabKeyDown}
          className="mt-8 flex flex-wrap gap-2"
        >
          {SERVICES.map((service, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={service.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={`relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border px-4 py-2 text-[0.875rem] font-semibold transition-colors duration-150 ${
                  isActive
                    ? "border-navy text-on-navy"
                    : "border-line-strong bg-paper text-ink-secondary hover:border-navy hover:text-navy"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="service-tab-active-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-[calc(var(--radius-sm)-1px)] bg-navy"
                  />
                )}
                <span
                  className={`font-num relative text-[0.75rem] ${
                    isActive ? "text-on-navy-muted" : "text-accent"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative">{service.title}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <ExpandingCards
            items={cardItems}
            activeIndex={activeIndex}
            onActiveIndexChange={setActiveIndex}
          />
        </div>
      </div>
    </section>
  );
}
