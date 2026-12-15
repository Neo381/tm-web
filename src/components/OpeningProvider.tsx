"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface OpeningContextValue {
  /** True once the splash hands off to the hero (or is skipped) */
  opened: boolean;
  /** True while the splash overlay is actively hiding the header logo */
  splashActive: boolean;
  openHero: () => void;
  finishSplash: () => void;
}

const OpeningContext = createContext<OpeningContextValue>({
  opened: true,
  splashActive: false,
  openHero: () => {},
  finishSplash: () => {},
});

export function OpeningProvider({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const [splashActive, setSplashActive] = useState(true);

  const openHero = useCallback(() => setOpened(true), []);
  const finishSplash = useCallback(() => setSplashActive(false), []);

  const value = useMemo(
    () => ({ opened, splashActive, openHero, finishSplash }),
    [opened, splashActive, openHero, finishSplash]
  );

  return (
    <OpeningContext.Provider value={value}>{children}</OpeningContext.Provider>
  );
}

export function useOpening() {
  return useContext(OpeningContext);
}
