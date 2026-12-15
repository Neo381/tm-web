import { EVENT_SCENES } from "@/data/site-content";

export function ScenesBand() {
  return (
    <section
      id="scenes"
      className="navy-surface bg-navy py-20 text-on-navy sm:py-28"
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8">
        <div className="max-w-[42rem]">
          <h2 className="text-[clamp(1.75rem,2.8vw,2.375rem)] font-bold leading-[1.25] tracking-[-0.02em] text-on-navy">
            対応する催事シーン
          </h2>
          <p className="mt-4 text-base leading-[1.8] text-on-navy-muted">
            自治体のお祭りや野外フェスから、企業の周年記念式典・神事・展示会まで。会場条件と目的に合わせた体制を組み上げます。
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 border-t border-line-navy md:grid-cols-2">
          {EVENT_SCENES.map((scene, index) => (
            <article
              key={scene.id}
              className={`border-b border-line-navy py-8 sm:py-10 ${
                index % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"
              }`}
            >
              <p className="text-[0.875rem] font-medium text-on-navy-muted">
                {scene.category}
              </p>
              <h3 className="mt-2 text-[1.25rem] font-bold leading-snug text-on-navy">
                {scene.title}
              </h3>
              <p className="mt-3.5 text-[0.9375rem] leading-[1.85] text-on-navy-muted">
                {scene.description}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${scene.title}の主な担当範囲`}>
                {scene.deliverables.map((item) => (
                  <li
                    key={item}
                    className="rounded-[var(--radius-sm)] border border-line-navy bg-navy-elevated px-3 py-1 text-[0.8125rem] text-on-navy"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
