import Image from "next/image";
import { COMPANY_INFO, NAV_ITEMS } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="navy-surface border-t border-line-navy bg-navy text-on-navy">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center rounded-[var(--radius-sm)] bg-paper px-3 py-1.5">
                <Image
                  src="/images/logo.png"
                  alt="合同会社ティーエム ロゴ"
                  width={96}
                  height={56}
                  className="h-7 w-auto"
                />
              </div>
              <div>
                <p className="text-base font-bold text-on-navy">{COMPANY_INFO.name}</p>
                <p className="text-[0.8125rem] text-on-navy-muted">
                  {COMPANY_INFO.englishName}
                </p>
              </div>
            </div>

            <address className="mt-5 not-italic text-[0.875rem] leading-[1.8] text-on-navy-muted">
              <p>
                {COMPANY_INFO.postalCode} {COMPANY_INFO.address}
              </p>
              <p className="mt-1">
                電話：
                <a
                  href={COMPANY_INFO.telHref}
                  className="font-num text-on-navy underline decoration-line-navy underline-offset-4 transition-colors duration-150 hover:text-white"
                >
                  {COMPANY_INFO.tel}
                </a>
                <span className="mx-2 text-line-navy">/</span>
                携帯：
                <a
                  href={COMPANY_INFO.mobileHref}
                  className="font-num text-on-navy underline decoration-line-navy underline-offset-4 transition-colors duration-150 hover:text-white"
                >
                  {COMPANY_INFO.mobile}
                </a>
              </p>
            </address>
          </div>

          <nav aria-label="フッターナビゲーション">
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-[0.9375rem]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-on-navy-muted transition-colors duration-150 hover:text-on-navy"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="inline-flex min-h-10 items-center text-on-navy-muted transition-colors duration-150 hover:text-on-navy"
                >
                  お問い合わせ
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-line-navy pt-6 text-[0.8125rem] text-on-navy-muted sm:flex-row sm:items-center">
          <p>© 2026 {COMPANY_INFO.name}</p>
          <a
            href="#top"
            className="inline-flex min-h-9 items-center text-on-navy-muted transition-colors duration-150 hover:text-on-navy"
          >
            ページの先頭へ戻る
          </a>
        </div>
      </div>
    </footer>
  );
}
