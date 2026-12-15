"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, m, useReducedMotion } from "motion/react";
import { COMPANY_INFO } from "@/data/site-content";
import { useOpening } from "@/components/OpeningProvider";

type Stage = "lit" | "handoff" | "skip" | "done";

const HOLD_SECONDS = 0.95;
const FLIGHT_SECONDS = 0.82;

export function StageSplash() {
  const [stage, setStage] = useState<Stage>("lit");
  const prefersReducedMotion = useReducedMotion();
  const { openHero, finishSplash } = useOpening();

  const logoWrapRef = useRef<HTMLDivElement>(null);
  const handedRef = useRef(false);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (seconds: number, fn: () => void) => {
      timers.push(setTimeout(fn, seconds * 1000));
    };

    const completeAll = () => {
      openHero();
      finishSplash();
      setStage("done");
    };

    const isSmallScreen = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isSmallScreen) {
      completeAll();
      return;
    }

    const triggerHandoff = () => {
      if (handedRef.current) return;
      handedRef.current = true;
      setStage("handoff");
      openHero();

      const fromEl = logoWrapRef.current;
      const toEl = document.getElementById("site-header-logo");

      if (!fromEl || !toEl) {
        later(0.35, () => {
          finishSplash();
          setStage("done");
        });
        return;
      }

      const from = fromEl.getBoundingClientRect();
      const to = toEl.getBoundingClientRect();
      const scaleTarget = Math.max(0.2, to.height / from.height);
      const dx = to.left - from.left;
      const dy = to.top - from.top;

      animate(
        fromEl,
        {
          x: [0, dx],
          y: [0, dy],
          scale: [1, scaleTarget],
        },
        {
          duration: FLIGHT_SECONDS,
          ease: [0.7, 0, 0.2, 1],
        }
      ).then(() => {
        finishSplash();
        setStage("done");
      });
    };

    const handleSkip = () => {
      if (handedRef.current) return;
      handedRef.current = true;
      timers.forEach((t) => clearTimeout(t));
      timers.length = 0;
      setStage("skip");
      openHero();
      later(0.28, () => {
        finishSplash();
        setStage("done");
      });
    };

    skipRef.current = handleSkip;
    later(HOLD_SECONDS, triggerHandoff);
    later(4.0, completeAll);

    window.addEventListener("keydown", handleSkip, { once: true });

    return () => {
      timers.forEach((t) => clearTimeout(t));
      window.removeEventListener("keydown", handleSkip);
    };
  }, [prefersReducedMotion, openHero, finishSplash]);

  if (stage === "done") return null;

  const isFadingOut = stage === "handoff" || stage === "skip";

  return (
    <div
      aria-hidden="true"
      onPointerDown={() => skipRef.current()}
      className="fixed inset-0 z-[100] grid cursor-pointer place-items-center"
    >
      {/* Deep navy curtain */}
      <m.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isFadingOut ? 0 : 1 }}
        transition={{
          duration: stage === "skip" ? 0.24 : FLIGHT_SECONDS * 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 bg-navy"
      />

      {/* Overhead stage spotlight beam */}
      <m.div
        initial={{ opacity: 0, scale: 0.78 }}
        animate={{
          opacity: isFadingOut ? 0 : 1,
          scale: isFadingOut ? 1.15 : 1,
        }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background:
            "conic-gradient(from 154deg at 50% -10%, transparent 0deg, rgba(165, 208, 255, 0.34) 22deg, rgba(46, 125, 255, 0.38) 32deg, transparent 54deg)",
        }}
        className="pointer-events-none absolute inset-0 blur-xl"
      />

      {/* Soft circular spotlight pool behind the transparent logo (no white box) */}
      <m.div
        initial={{ opacity: 0, scale: 0.72 }}
        animate={{
          opacity: isFadingOut ? 0 : 1,
          scale: isFadingOut ? 1.15 : 1,
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            "radial-gradient(ellipse 52% 44% at 50% 48%, rgba(244, 249, 255, 0.92) 0%, rgba(190, 222, 255, 0.45) 38%, rgba(11, 67, 168, 0.12) 64%, transparent 82%)",
        }}
        className="pointer-events-none absolute h-[320px] w-[480px] blur-md sm:h-[360px] sm:w-[560px]"
      />

      {/* Transparent TM logo mark flying directly to the header */}
      <div className="relative flex flex-col items-center">
        <div ref={logoWrapRef} className="origin-top-left">
          <m.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{
              opacity: stage === "skip" ? 0 : 1,
              scale: 1,
              y: 0,
            }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              filter: isFadingOut
                ? "none"
                : "drop-shadow(0 0 18px rgba(255, 255, 255, 0.65))",
            }}
          >
            <Image
              src="/images/logo-transparent.png"
              alt=""
              width={210}
              height={124}
              priority
              className="h-20 w-auto sm:h-24"
            />
          </m.div>
        </div>

        <m.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: isFadingOut ? 0 : 1, y: isFadingOut ? -4 : 0 }}
          transition={{ duration: 0.45, delay: isFadingOut ? 0 : 0.18 }}
          className="mt-7 text-[0.9375rem] font-medium tracking-[0.16em] text-on-navy"
        >
          {COMPANY_INFO.name}
        </m.p>
      </div>
    </div>
  );
}
