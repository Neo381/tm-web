"use client";

import {
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import { m, useReducedMotion } from "motion/react";
import { COMPANY_INFO } from "@/data/site-content";
import { useOpening } from "@/components/OpeningProvider";
import { StageSpotlightCanvas } from "@/components/ui/stage-spotlight-canvas";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const HEADLINE_LINES = ["秋田の催事を、", "確かな技術で支える。"] as const;

export function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { opened } = useOpening();

  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const lampRef = useRef({ x: 50, y: 18 });

  const go = prefersReducedMotion || opened;

  const updateLamp = (x: number, y: number) => {
    lampRef.current = { x, y };
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      stageRef.current?.style.setProperty("--lx", `${lampRef.current.x}%`);
      stageRef.current?.style.setProperty("--ly", `${lampRef.current.y}%`);
    });
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    updateLamp(
      ((event.clientX - rect.left) / rect.width) * 100,
      ((event.clientY - rect.top) / rect.height) * 100
    );
  };

  const handlePointerLeave = () => {
    updateLamp(50, 18);
  };

  return (
    <section
      id="top"
      className="navy-surface relative isolate overflow-hidden bg-navy pb-12 pt-9 text-on-navy sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14"
    >
      {/* Deep-navy WebGL2 volumetric stage spotlight & luminous dust particles */}
      <StageSpotlightCanvas lit={go} reduceMotion={prefersReducedMotion} />

      <div className="relative z-10 mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8">
        {/* Top headline, lead & actions */}
        <div className="mx-auto max-w-[48rem] text-center">
          <h1 className="text-[clamp(1.85rem,3.6vw,3.2rem)] font-bold leading-[1.24] tracking-[-0.025em] text-on-navy">
            <span className="sr-only">
              {HEADLINE_LINES[0]}
              {HEADLINE_LINES[1]}
            </span>
            <span aria-hidden="true" className="inline-flex flex-wrap justify-center">
              {HEADLINE_LINES.map((line, idx) => (
                <span
                  key={line}
                  className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em]"
                >
                  <m.span
                    initial={prefersReducedMotion ? false : { y: "105%" }}
                    animate={go ? { y: "0%" } : { y: "105%" }}
                    transition={{
                      delay: 0.08 + idx * 0.12,
                      duration: 0.72,
                      ease: EASE_OUT,
                    }}
                    className={`inline-block ${
                      idx === 1 ? "text-[#8cb8ff]" : "text-white"
                    }`}
                  >
                    {line}
                  </m.span>
                </span>
              ))}
            </span>
          </h1>

          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.28, duration: 0.55, ease: EASE_OUT }}
            className="jp-phrase mx-auto mt-4 max-w-[38rem] text-[1.03125rem] leading-[1.8] text-on-navy-muted"
          >
            企画立案から音響・照明・会場設営・看板製作まで、
            <span className="inline-block">合同会社ティーエム</span>
            が一貫して手掛けます。
          </m.p>

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.38, duration: 0.55, ease: EASE_OUT }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
          >
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-sm)] bg-paper px-7 py-3 text-[0.9375rem] font-semibold text-navy shadow-[var(--shadow-subtle)] transition-colors duration-150 hover:bg-[#dbe9ff]"
            >
              見積もり・相談を依頼する
            </a>
            <a
              href="#services"
              className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-sm)] border border-line-navy bg-navy-elevated/70 px-7 py-3 text-[0.9375rem] font-medium text-on-navy backdrop-blur-sm transition-colors duration-150 hover:border-[#8cb8ff] hover:bg-navy-elevated"
            >
              事業領域を見る
            </a>
          </m.div>
        </div>

        {/* Full-width stage photograph */}
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ delay: 0.44, duration: 0.72, ease: EASE_OUT }}
          className="mt-8 sm:mt-10"
        >
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ "--lx": "50%", "--ly": "18%" } as CSSProperties}
            className="relative overflow-hidden rounded-[var(--radius-md)] border border-line-navy bg-navy shadow-[0_24px_64px_-20px_rgba(0,0,0,0.65)]"
          >
            <div className="relative aspect-[16/9] w-full sm:aspect-[21/9] lg:max-h-[420px]">
              <Image
                src="/images/stage-blue.webp"
                alt="青いステージ照明が降り注ぐ大型イベント会場とテクニカルオペレーションブース"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover object-center"
              />

              {/* Pointer-following subtle stage lamp reflection */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at var(--lx) var(--ly), rgba(190, 224, 255, 0.24) 0%, rgba(11, 67, 168, 0.08) 28%, transparent 56%)",
                  mixBlendMode: "screen",
                }}
                className="pointer-events-none absolute inset-0"
              />

              {/* Opening spotlight sweep beam */}
              {!prefersReducedMotion && go && (
                <m.div
                  aria-hidden="true"
                  initial={{ x: "-65%", opacity: 0.85 }}
                  animate={{ x: "165%", opacity: 0 }}
                  transition={{ duration: 1.15, delay: 0.15, ease: EASE_OUT }}
                  style={{
                    background:
                      "linear-gradient(95deg, transparent, rgba(190, 224, 255, 0.36) 50%, transparent)",
                    mixBlendMode: "screen",
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2"
                />
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[0.875rem] text-on-navy-muted">
            <span>拠点：{COMPANY_INFO.address}</span>
            <span>
              お電話：
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-num text-on-navy underline decoration-line-navy underline-offset-4 transition-colors duration-150 hover:text-white"
              >
                {COMPANY_INFO.phone}
              </a>
            </span>
          </div>
        </m.div>
      </div>
    </section>
  );
}
