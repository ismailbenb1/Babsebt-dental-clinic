import { CalendarCheck, Check, Clock, Hand, Phone } from "lucide-react";
import heroImg from "@/assets/images/hero.jpg";
import { cn } from "@/utils/cn";
import { useLang } from "@/lib/lang";
import { useBooking } from "@/lib/booking";
import { CLINIC } from "@/data/content";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** Welcome section: greets the visitor and offers the two main actions. */
export function Hero() {
  const { t, heading } = useLang();
  const { openBooking } = useBooking();
  const h = t.hero;

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-8 sm:pt-14 lg:pb-28 lg:pt-16">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 end-[-12%] h-[560px] w-[560px] rounded-full bg-brand-100/90 blur-3xl" />
        <div className="absolute start-[-18%] top-[55%] h-[420px] w-[420px] rounded-full bg-brand-200/50 blur-3xl" />
        <div className="absolute inset-0 bg-zellige opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_65%)]" />
      </div>

      <div className="wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Welcome copy */}
        <div className="min-w-0 lg:col-span-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-1.5 text-sm font-semibold text-brand-900 shadow-sm">
              <Hand className="h-4 w-4 text-brand-600" aria-hidden="true" />
              {h.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1
              className={cn(
                "mt-6 text-balance text-[2.4rem] leading-[1.3] text-ink sm:text-5xl sm:leading-[1.25] lg:text-[3.3rem] lg:leading-[1.22]",
                heading,
              )}
            >
              {h.titleA} <span className="text-brand-700">{h.titleHighlight}</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{h.lead}</p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" icon={<CalendarCheck />} onClick={() => openBooking()}>
                {h.ctaPrimary}
              </Button>
              <Button href="#services" variant="outline" size="lg">
                {h.ctaSecondary}
              </Button>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-sm text-ink-soft">
              <Clock className="h-4 w-4 text-brand-600" aria-hidden="true" />
              {h.ctaHint}
            </p>
          </Reveal>
          <Reveal delay={320}>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
              {h.chips.map((c) => (
                <li key={c} className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-ink-soft">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Visual */}
        <div className="min-w-0 lg:col-span-6">
          <Reveal delay={120} className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px]">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2.75rem] bg-brand-100/70" />
            <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-soft ring-[6px] ring-white">
              <img
                src={heroImg}
                alt={h.imageAlt}
                className="h-full w-full object-cover"
                width={880}
                height={1100}
                fetchPriority="high"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-brand-900/30 via-transparent to-transparent"
              />
            </div>

            <a
              href={`tel:${CLINIC.phoneIntl}`}
              className="float-a absolute -start-6 top-[8%] hidden items-center gap-3 rounded-2xl bg-white p-3.5 pe-5 shadow-soft ring-1 ring-black/5 transition-colors hover:bg-brand-50 sm:flex lg:-start-16"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 text-ink">
                <Phone className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <span>
                <span className="block text-xs font-semibold text-ink-muted">{h.cardPhone.label}</span>
                <bdi className="block text-base font-bold text-ink">{CLINIC.phoneDisplay}</bdi>
              </span>
            </a>

            {/* Welcome speech bubble */}
            <div className="float-b absolute -end-6 bottom-[8%] hidden items-center gap-3 rounded-2xl rounded-ee-md bg-white p-3.5 pe-5 shadow-soft ring-1 ring-black/5 sm:flex lg:-end-16">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-900 text-brand-200">
                <Icon name="smile" className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-sm font-bold text-ink">{h.cardWelcome.title}</span>
                <span className="block text-sm text-ink-soft">{h.cardWelcome.text}</span>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
