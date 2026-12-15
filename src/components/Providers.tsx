"use client";

import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { OpeningProvider } from "@/components/OpeningProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        <OpeningProvider>{children}</OpeningProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
