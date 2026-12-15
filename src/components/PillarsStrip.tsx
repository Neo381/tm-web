import { PILLARS } from "@/data/site-content";

export function PillarsStrip() {
  return (
    <section
      aria-label="合同会社ティーエムの強み"
      className="border-y border-line bg-paper"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8">
        <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="py-8 md:px-8 md:py-11 md:first:pl-0 md:last:pr-0"
            >
              <h2 className="text-[1.125rem] font-bold tracking-[-0.015em] text-navy">
                {pillar.title}
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-[1.8] text-ink-secondary">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
