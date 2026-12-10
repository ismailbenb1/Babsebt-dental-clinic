import { useState, type MouseEvent } from "react";
import { ArrowLeft, ArrowRight, CalendarCheck, Check, Phone } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLang } from "@/lib/lang";
import { CLINIC } from "@/data/content";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

interface Props {
  onBook: (serviceId: string) => void;
}

export function Services({ onBook }: Props) {
  const { t, heading } = useLang();
  const s = t.services;
  const [activeId, setActiveId] = useState<string>(s.items[0]?.id ?? "general");
  const current = s.items.find((i) => i.id === activeId) ?? s.items[0];
  if (!current) return null;

  // On small screens the list is a horizontal scroller: keep the chosen chip in view.
  const choose = (id: string) => (e: MouseEvent<HTMLButtonElement>) => {
    setActiveId(id);
    if (window.innerWidth < 1024) {
      e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  return (
    <section id="services" className="bg-sand-100 py-20 lg:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={s.eyebrow} title={s.title} lead={s.lead} icon="stethoscope" />
          <Reveal delay={100} className="hidden text-sm text-ink-muted lg:block">
            {s.hint}
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Service list */}
          <Reveal className="min-w-0 lg:col-span-5">
            <div
              role="tablist"
              aria-label={s.eyebrow}
              className="scrollbar-none -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2 max-lg:[mask-image:linear-gradient(to_right,transparent,black_28px,black_calc(100%-28px),transparent)] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {s.items.map((item) => {
                const isActive = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={choose(item.id)}
                    className={cn(
                      "group flex shrink-0 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-start transition-all duration-200 lg:w-full",
                      isActive
                        ? "border-brand-500 bg-brand-500 text-ink shadow-soft"
                        : "border-sand-200 bg-white text-ink hover:border-brand-300 hover:bg-brand-50",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors",
                        isActive ? "bg-ink/10 text-ink" : "bg-brand-50 text-brand-800",
                      )}
                    >
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="whitespace-nowrap font-semibold">{item.title}</span>
                      <span className={cn("truncate text-xs", isActive ? "text-ink/70" : "text-ink-soft")}>
                        {item.short}
                      </span>
                    </span>
                    <ArrowRight className="ms-auto hidden h-4 w-4 shrink-0 opacity-60 ltr:block" aria-hidden="true" />
                    <ArrowLeft className="ms-auto hidden h-4 w-4 shrink-0 opacity-60 rtl:block" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Detail panel */}
          <Reveal delay={100} className="min-w-0 lg:col-span-7">
            <div
              key={current.id}
              role="tabpanel"
              className="animate-fade-in relative flex h-full flex-col justify-center overflow-hidden rounded-3xl border border-sand-200 bg-sand-50 p-6 sm:p-10"
            >
              <Icon name={current.icon} className="absolute -end-8 -top-8 h-44 w-44 text-brand-200/50" />
              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-500 text-ink shadow-soft">
                    <Icon name={current.icon} className="h-7 w-7" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-brand-800">{current.short}</p>
                    <h3 className={cn("mt-0.5 text-2xl leading-snug text-ink", heading)}>{current.title}</h3>
                  </div>
                </div>
                <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">{current.long}</p>
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {current.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 rounded-xl bg-white px-3.5 py-3 text-sm font-medium text-ink ring-1 ring-sand-200"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button onClick={() => onBook(current.id)} icon={<CalendarCheck />}>
                    {s.bookThis}
                  </Button>
                  {CLINIC.hasPhone && (
                    <Button href={`tel:${CLINIC.phoneIntl}`} variant="ghost" icon={<Phone />}>
                      {t.booking.info.phone.action}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
