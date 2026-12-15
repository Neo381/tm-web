"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Phone, Mail, MapPin } from "lucide-react";
import { COMPANY_INFO } from "@/data/site-content";

const INQUIRY_SCOPES = [
  "企画・式典・神事",
  "音響・映像照明",
  "会場設営・備品レンタル",
  "キャスティング・販促",
  "看板・印刷物製作",
] as const;

interface FormValues {
  name: string;
  organization: string;
  email: string;
  phone: string;
  scopes: string[];
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  organization: "",
  email: "",
  phone: "",
  scopes: [],
  message: "",
};

export function CompanyContact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const toggleScope = (scope: string) => {
    setValues((prev) => ({
      ...prev,
      scopes: prev.scopes.includes(scope)
        ? prev.scopes.filter((item) => item !== scope)
        : [...prev.scopes, scope],
    }));
  };

  const validate = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!current.name.trim()) {
      nextErrors.name = "お名前を入力してください。";
    }

    if (!current.email.trim()) {
      nextErrors.email = "メールアドレスを入力してください。";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      nextErrors.email = "name@example.com の形式でメールアドレスを入力してください。";
    }

    if (!current.message.trim()) {
      nextErrors.message = "予定時期やご希望の業務など、ご相談内容を入力してください。";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.email) {
        emailInputRef.current?.focus();
      } else if (nextErrors.message) {
        messageInputRef.current?.focus();
      }
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="company" className="bg-canvas py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="min-w-0">
            <h2 className="text-[clamp(1.75rem,2.8vw,2.375rem)] font-bold leading-[1.25] tracking-[-0.02em] text-navy">
              会社概要・お問い合わせ
            </h2>
            <p className="mt-4 text-base leading-[1.8] text-ink-secondary">
              イベントの規模やご予算に応じたプランをご提案します。相見積もりや機材レンタルのみのご相談も承ります。
            </p>

            <dl className="mt-10 divide-y divide-line border-y border-line text-[0.9375rem]">
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-medium text-ink-muted">会社名</dt>
                <dd className="font-semibold text-navy">{COMPANY_INFO.name}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-medium text-ink-muted">所在地</dt>
                <dd className="text-ink">
                  <span className="font-num block text-ink-secondary">{COMPANY_INFO.postalCode}</span>
                  <span className="inline-flex items-start gap-1.5">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{COMPANY_INFO.address}</span>
                  </span>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-medium text-ink-muted">代表電話</dt>
                <dd>
                  <a
                    href={COMPANY_INFO.telHref}
                    className="font-num link-underline inline-flex items-center gap-1.5 font-medium text-navy"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{COMPANY_INFO.tel}</span>
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-medium text-ink-muted">直通携帯</dt>
                <dd>
                  <a
                    href={COMPANY_INFO.mobileHref}
                    className="font-num link-underline inline-flex items-center gap-1.5 font-medium text-navy"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{COMPANY_INFO.mobile}</span>
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-medium text-ink-muted">メール</dt>
                <dd>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="link-underline inline-flex items-center gap-1.5 break-all font-medium text-navy"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-medium text-ink-muted">対応エリア</dt>
                <dd className="text-ink">{COMPANY_INFO.coverage}</dd>
              </div>
            </dl>
          </div>

          <div
            id="contact"
            className="min-w-0 rounded-[var(--radius-md)] border border-line bg-paper p-6 shadow-[var(--shadow-subtle)] sm:p-9"
          >
            <h3 className="text-[1.375rem] font-bold tracking-[-0.015em] text-navy">
              見積もり・ご相談フォーム
            </h3>
            <p className="mt-2 text-[0.9375rem] text-ink-secondary">
              通常2営業日以内に担当よりご連絡します。お急ぎの際はお電話でも承ります。
            </p>

            <div role="status" aria-live="polite" className="mt-5">
              {submitted && (
                <div className="rounded-[var(--radius-sm)] border border-[var(--status-success-border)] bg-[var(--status-success-bg)] p-5 text-[var(--status-success)]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-bold">お問い合わせを受け付けました。</p>
                      <p className="mt-1 text-[0.9375rem]">
                        ご入力いただいたメールアドレス（{values.email}）宛に、担当より折り返しご連絡いたします。
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-4 inline-flex min-h-10 items-center rounded-[var(--radius-sm)] border border-[var(--status-success)] bg-paper px-4 py-2 text-[0.875rem] font-medium text-[var(--status-success)] transition-colors duration-150 hover:bg-[var(--status-success-bg)]"
                      >
                        別の内容を相談する
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {!submitted && (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[0.875rem] font-semibold text-navy"
                    >
                      お名前 <span className="text-[var(--status-error)]">（必須）</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="秋田 太郎"
                      value={values.name}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, name: event.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className={`mt-1.5 block w-full rounded-[var(--radius-sm)] border bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 ${
                        errors.name
                          ? "border-[var(--status-error)] bg-[var(--status-error-bg)]"
                          : "border-line-strong hover:border-navy"
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[0.875rem] text-[var(--status-error)]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-[0.875rem] font-semibold text-navy"
                    >
                      貴社名・自治体・団体名
                    </label>
                    <input
                      id="contact-org"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      placeholder="〇〇実行委員会"
                      value={values.organization}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, organization: event.target.value }))
                      }
                      className="mt-1.5 block w-full rounded-[var(--radius-sm)] border border-line-strong bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 hover:border-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[0.875rem] font-semibold text-navy"
                    >
                      メールアドレス <span className="text-[var(--status-error)]">（必須）</span>
                    </label>
                    <input
                      ref={emailInputRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      placeholder="name@example.com"
                      value={values.email}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, email: event.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className={`mt-1.5 block w-full rounded-[var(--radius-sm)] border bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 ${
                        errors.email
                          ? "border-[var(--status-error)] bg-[var(--status-error-bg)]"
                          : "border-line-strong hover:border-navy"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-[0.875rem] text-[var(--status-error)]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[0.875rem] font-semibold text-navy"
                    >
                      お電話番号
                    </label>
                    <input
                      id="contact-phone"
                      name="tel"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="018-000-0000"
                      value={values.phone}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, phone: event.target.value }))
                      }
                      className="font-num mt-1.5 block w-full rounded-[var(--radius-sm)] border border-line-strong bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 hover:border-navy"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="text-[0.875rem] font-semibold text-navy">
                    ご希望の業務（複数選択可）
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {INQUIRY_SCOPES.map((scope) => {
                      const checked = values.scopes.includes(scope);
                      return (
                        <label
                          key={scope}
                          className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border px-3.5 py-2 text-[0.875rem] transition-colors duration-150 ${
                            checked
                              ? "border-accent bg-accent-soft font-medium text-navy"
                              : "border-line-strong bg-paper text-ink-secondary hover:border-navy"
                          }`}
                        >
                          <input
                            type="checkbox"
                            name="scopes"
                            value={scope}
                            checked={checked}
                            onChange={() => toggleScope(scope)}
                            className="h-4 w-4 accent-[var(--accent-primary)]"
                          />
                          <span>{scope}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[0.875rem] font-semibold text-navy"
                  >
                    ご相談内容 <span className="text-[var(--status-error)]">（必須）</span>
                  </label>
                  <textarea
                    ref={messageInputRef}
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="例：10月上旬に秋田市内で開催予定の記念式典について、音響設備とステージ看板の見積もりを相談したいです。"
                    value={values.message}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, message: event.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={`mt-1.5 block w-full rounded-[var(--radius-sm)] border bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 ${
                      errors.message
                        ? "border-[var(--status-error)] bg-[var(--status-error-bg)]"
                        : "border-line-strong hover:border-navy"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-[0.875rem] text-[var(--status-error)]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full items-center justify-center rounded-[var(--radius-sm)] bg-navy px-6 py-3 text-[0.9375rem] font-semibold text-on-navy shadow-[var(--shadow-subtle)] transition-colors duration-150 hover:bg-accent sm:w-auto sm:min-w-[15rem]"
                  >
                    お問い合わせを送信する
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
