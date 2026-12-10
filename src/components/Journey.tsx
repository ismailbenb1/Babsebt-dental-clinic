import { useLang } from "@/lib/lang";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** How a visit unfolds + an illustrated card with the evening opening hours. */
export function Journey() {
  const { t } = useLang();
  const j = t.journey;

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-6">
          <SectionHeading eyebrow={j.eyebrow} title={j.title} lead={j.lead} icon="calendar" />
          <ol className="relative mt-10">
            <span
              aria-hidden="true"
              className="absolute bottom-6 start-5 top-6 border-s-2 border-dashed border-brand-200"
            />
            {j.steps.map((step, i) => (
              <li key={step.title} className="relative pb-8 last:pb-0">
                <Reveal delay={i * 90} className="flex gap-5">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 text-ink ring-4 ring-white">
                    <Icon name={step.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <div className="pt-0.5">
                    <p className="text-xs font-bold tracking-widest text-brand-700">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-ink">{step.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink-soft">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal delay={100} className="min-w-0 lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl bg-brand-900 p-6 text-brand-50 shadow-soft sm:p-8">
            <div aria-hidden="true" className="bg-zellige absolute inset-0 opacity-60" />
            <div
              aria-hidden="true"
              className="absolute -end-16 -top-16 h-56 w-56 rounded-full bg-brand-500/35 blur-2xl"
            />
            <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <svg viewBox="0 0 160 160" className="h-36 w-36 shrink-0" aria-hidden="true">
                <path
                  d="M30 152V70C30 34 50 14 80 6c30 8 50 28 50 64v82z"
                  fill="#f8f3ea"
                  fillOpacity="0.06"
                  stroke="#d3c1a3"
                  strokeWidth="2"
                />
                {/* Sun: the clinic opens at 8 in the morning */}
                <path
                  d="M66 44h5M61.9 53.9l3.5 3.5M52 58v5M42.1 53.9l-3.5 3.5M38 44h-5M42.1 34.1l-3.5-3.5M52 30v-5M61.9 34.1l3.5-3.5"
                  stroke="#d3c1a3"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="52" cy="44" r="10" fill="#d3c1a3" />
                {/* Moon: and stays open until midnight */}
                <path d="M112 26A16 16 0 1 0 112 58A22 22 0 0 1 112 26z" fill="#d3c1a3" />
                <circle cx="134" cy="24" r="1.6" fill="#efe6d7" />
                <circle cx="126" cy="62" r="1.3" fill="#efe6d7" />
                {/* Clock showing 8:00 */}
                <circle cx="80" cy="112" r="25" fill="#141210" stroke="#d3c1a3" strokeWidth="2.5" />
                <path d="M80 112V95" stroke="#efe6d7" strokeWidth="3" strokeLinecap="round" />
                <path d="M80 112l-10 6" stroke="#efe6d7" strokeWidth="3" strokeLinecap="round" />
                <circle cx="80" cy="112" r="2.4" fill="#d3c1a3" />
              </svg>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-brand-300">{j.card.badge}</p>
                <h3 className="mt-1 text-2xl font-bold text-white">{j.card.title}</h3>
                <dl className="mt-4">
                  {j.card.rows.map((row) => (
                    <div
                      key={row.days}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-t border-white/10 py-3"
                    >
                      <dt className="text-brand-100/90">{row.days}</dt>
                      <dd className="whitespace-nowrap text-lg font-bold text-white tabular-nums">
                        <bdi>{row.time}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-sm leading-relaxed text-brand-100/80">{j.card.note}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
