"use client";

import {
  Compass,
  Sliders,
  HardHat,
  Users,
  PenTool,
} from "lucide-react";
import { SERVICES } from "@/data/site-content";
import {
  ExpandingCards,
  type ExpandingCardItem,
} from "@/components/ui/expanding-cards";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  planning: <Compass className="h-5 w-5" aria-hidden="true" />,
  "audio-lighting": <Sliders className="h-5 w-5" aria-hidden="true" />,
  staging: <HardHat className="h-5 w-5" aria-hidden="true" />,
  casting: <Users className="h-5 w-5" aria-hidden="true" />,
  creative: <PenTool className="h-5 w-5" aria-hidden="true" />,
};

export function ServicesShowcase() {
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

  return (
    <section id="services" className="bg-canvas py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8">
        <div className="max-w-[44rem]">
          <h2 className="text-[clamp(1.75rem,2.8vw,2.375rem)] font-bold leading-[1.25] tracking-[-0.02em] text-navy">
            事業領域
          </h2>
          <p className="jp-phrase mt-4 text-base leading-[1.8] text-ink-secondary">
            企画・運営から舞台技術、会場施工、サイン製作まで。各カードを選択すると対応範囲の詳細をご覧いただけます。
          </p>
        </div>

        <div className="mt-10">
          <ExpandingCards items={cardItems} defaultActiveIndex={0} />
        </div>
      </div>
    </section>
  );
}
