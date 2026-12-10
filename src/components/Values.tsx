import { useLang } from "@/lib/lang";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Values() {
  const { t } = useLang();
  const v = t.values;

  return (
    <section id="why" className="bg-zellige relative bg-brand-50 py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-brand-50 via-transparent to-brand-50"
      />
      <div className="wrap relative">
        <SectionHeading align="center" eyebrow={v.eyebrow} title={v.title} lead={v.lead} icon="heart" />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {v.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-brand-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-ink transition-colors group-hover:bg-brand-400">
                  <Icon name={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
