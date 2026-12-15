"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { COMPANY_INFO, NAV_ITEMS } from "@/data/site-content";
import { useOpening } from "@/components/OpeningProvider";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { splashActive } = useOpening();

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[var(--container-max)] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex min-h-11 items-center gap-3.5 py-1 text-ink transition-colors duration-150 hover:text-accent"
        >
          <span
            id="site-header-logo"
            className={`inline-flex shrink-0 items-center transition-opacity duration-200 ${
              splashActive ? "opacity-0" : "opacity-100"
            }`}
          >
            <Image
              src="/images/logo-transparent.png"
              alt=""
              width={116}
              height={68}
              priority
              className="h-8 w-auto shrink-0"
            />
          </span>
          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-line-strong sm:inline-block"
          />
          <span className="text-[0.9375rem] font-semibold tracking-tight text-ink">
            {COMPANY_INFO.name}
          </span>
        </a>

        <nav aria-label="主要ナビゲーション" className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-10 items-center text-[0.9375rem] font-medium text-ink-secondary transition-colors duration-150 hover:text-navy"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-sm)] bg-navy px-5 py-2.5 text-[0.875rem] font-medium text-on-navy transition-colors duration-150 hover:bg-accent"
          >
            お問い合わせ
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] border border-line text-ink transition-colors duration-150 hover:border-line-strong hover:bg-subtle md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.nav
            id="mobile-navigation"
            aria-label="モバイルナビゲーション"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-line bg-paper px-5 pb-6 pt-4 md:hidden"
          >
            <ul className="flex flex-col divide-y divide-line">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-12 items-center text-base font-medium text-ink transition-colors duration-150 hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-2">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 w-full items-center justify-center rounded-[var(--radius-sm)] bg-navy px-5 py-3 text-[0.9375rem] font-medium text-on-navy transition-colors duration-150 hover:bg-accent"
              >
                見積もり・相談を依頼する
              </a>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
