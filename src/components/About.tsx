import { BadgeCheck, Quote } from "lucide-react";
import doctorImg from "@/assets/images/doctor.jpg";
import { useLang } from "@/lib/lang";
import { useBooking } from "@/lib/booking";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function About() {
  const { t } = useLang();
  const { openBooking } = useBooking();
  const a = t.about;

  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="wrap grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="min-w-0 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[400px]">
            <div aria-hidden="true" className="absolute -end-5 -top-5 h-36 w-36 rounded-[2rem] bg-accent-100" />
            <div aria-hidden="true" className="absolute -start-5 bottom-10 h-40 w-40 rounded-[2rem] bg-brand-100" />
            <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-black/5">
              <img src={doctorImg} alt={a.imageAlt} className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="absolute inset-x-0 -bottom-6 flex justify-center">
              <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-soft ring-1 ring-black/5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-ink">
                  <BadgeCheck className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-base font-bold leading-tight text-ink">{a.badge.title}</span>
                  <span className="block text-xs text-ink-soft">{a.badge.sub}</span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="min-w-0 lg:col-span-7">
          <SectionHeading eyebrow={a.eyebrow} title={a.title} lead={a.lead} icon="smile" />
          <Reveal delay={100}>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink-soft">
              {a.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={160}>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {a.points.map((p) => (
                <li key={p.title} className="rounded-2xl border border-sand-200 bg-white p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-800">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-bold text-ink">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-brand-100 bg-brand-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-3">
                <Quote className="mt-1 h-5 w-5 shrink-0 text-brand-800 rtl:-scale-x-100" aria-hidden="true" />
                <p className="font-semibold leading-relaxed text-brand-900">{a.quote}</p>
              </div>
              <Button onClick={() => openBooking()} className="shrink-0">
                {a.cta}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
