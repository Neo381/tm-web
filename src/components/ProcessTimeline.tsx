"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { m, useInView, useReducedMotion } from "motion/react";
import { PROCESS_STEPS } from "@/data/site-content";

const STEP_GLOW_DURATION_MS = 2000;
const INTRO_COMPLETE_DELAY_MS = 1350;

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  const [introDone, setIntroDone] = useState(false);
  const [autoActiveStep, setAutoActiveStep] = useState<number | null>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const shouldShow = prefersReducedMotion || isInView;
  const activeStep = hoveredStep !== null ? hoveredStep : autoActiveStep;

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(
      setTimeout(() => {
        setIntroDone(true);
      }, INTRO_COMPLETE_DELAY_MS)
    );

    PROCESS_STEPS.forEach((_, index) => {
      const startAt = INTRO_COMPLETE_DELAY_MS + index * STEP_GLOW_DURATION_MS;
      timers.push(
        setTimeout(() => {
          setAutoActiveStep(index);
        }, startAt)
      );
    });

    const endAt =
      INTRO_COMPLETE_DELAY_MS + PROCESS_STEPS.length * STEP_GLOW_DURATION_MS + 250;
    timers.push(
      setTimeout(() => {
        setAutoActiveStep(null);
      }, endAt)
    );

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [isInView, prefersReducedMotion]);

  const activeProgressScale =
    activeStep !== null
      ? (activeStep + 1) / PROCESS_STEPS.length
      : shouldShow
        ? 1
        : 0;

  return (
    <section id="process" className="border-b border-line bg-paper py-20 sm:py-28">
      <div
        ref={sectionRef}
        className="mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8"
      >
        <div className="max-w-[44rem]">
          <h2 className="text-[clamp(1.75rem,2.8vw,2.375rem)] font-bold leading-[1.25] tracking-[-0.02em] text-navy">
            本番までの進行体制
          </h2>
          <p className="jp-phrase mt-4 text-base leading-[1.8] text-ink-secondary">
            初回のご相談から当日の運営・原状復帰まで。抜け漏れを防ぐ4つの工程で確実に進行します。
          </p>
        </div>

        <div className="relative mt-14">
          {/* Continuous horizontal progress track on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[1.25rem] hidden h-[2px] bg-line lg:block"
          >
            <m.div
              initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: activeProgressScale }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{
                boxShadow:
                  activeStep !== null ? "var(--shadow-stage-node)" : "none",
              }}
              className="h-full w-full origin-left bg-accent"
            />
          </div>

          <ol className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((item, index) => {
              const stepDelay = prefersReducedMotion ? 0 : index * 0.24;
              const isLast = index === PROCESS_STEPS.length - 1;
              const isIlluminated = activeStep === index;
              const isArrowLit = activeStep !== null && index === activeStep;

              return (
                <m.li
                  key={item.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={
                    shouldShow
                      ? {
                          opacity: 1,
                          y: isIlluminated && !prefersReducedMotion ? -6 : 0,
                        }
                      : { opacity: 0, y: 18 }
                  }
                  transition={
                    introDone || hoveredStep !== null
                      ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                      : {
                          duration: 0.48,
                          delay: stepDelay,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                  onFocus={() => setHoveredStep(index)}
                  onBlur={() => setHoveredStep(null)}
                  tabIndex={0}
                  className="relative flex flex-col"
                >
                  {/* Top step badge & directional arrow */}
                  <div className="flex items-center justify-between">
                    <m.span
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { scale: isIlluminated ? 1.08 : 1 }
                      }
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        boxShadow: isIlluminated
                          ? "var(--shadow-stage-node)"
                          : "var(--shadow-subtle)",
                      }}
                      className={`font-num relative z-10 inline-flex h-10 min-w-10 items-center justify-center rounded-[var(--radius-sm)] px-2.5 text-[0.9375rem] font-bold transition-colors duration-300 ${
                        isIlluminated
                          ? "bg-accent text-white"
                          : "bg-navy text-on-navy"
                      }`}
                    >
                      {String(item.step).padStart(2, "0")}
                    </m.span>

                    {!isLast && (
                      <m.span
                        aria-hidden="true"
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : {
                                x: isArrowLit ? 3 : 0,
                                scale: isArrowLit ? 1.12 : 1,
                              }
                        }
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          boxShadow: isArrowLit
                            ? "var(--shadow-stage-node)"
                            : "none",
                        }}
                        className={`relative z-10 hidden h-7 w-7 items-center justify-center rounded-full border transition-colors duration-300 lg:inline-flex ${
                          isArrowLit
                            ? "border-accent bg-accent text-white"
                            : "border-line bg-paper text-accent"
                        }`}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </m.span>
                    )}
                  </div>

                  {/* Illuminated step card box */}
                  <div
                    style={{
                      boxShadow: isIlluminated
                        ? "var(--shadow-stage-glow)"
                        : "var(--shadow-subtle)",
                    }}
                    className={`mt-5 flex flex-1 flex-col rounded-[var(--radius-md)] border p-5 transition-[border-color,background-color,box-shadow] duration-500 sm:p-6 ${
                      isIlluminated
                        ? "border-accent bg-paper"
                        : "border-line bg-canvas/55"
                    }`}
                  >
                    <p
                      className={`text-[0.875rem] font-medium transition-colors duration-300 ${
                        isIlluminated ? "text-accent" : "text-ink-muted"
                      }`}
                    >
                      {item.summary}
                    </p>
                    <h3 className="mt-2 text-[1.125rem] font-bold leading-snug text-navy">
                      {item.title}
                    </h3>
                    <p className="jp-phrase mt-3 text-[0.9375rem] leading-[1.8] text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                </m.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
