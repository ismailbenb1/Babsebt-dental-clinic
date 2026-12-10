import { Sparkles } from "lucide-react";
import smileImg from "@/assets/images/smile.jpg";
import { cn } from "@/utils/cn";
import { useLang } from "@/lib/lang";
import { useBooking } from "@/lib/booking";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function SmileBanner() {
  const { t, heading } = useLang();
  const { openBooking } = useBooking();
  const s = t.smile;

  return (
    <section className="relative overflow-hidden bg-brand-900 py-20 text-white lg:py-28">
      <div aria-hidden="true" className="bg-zellige absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute -top-32 end-[-10%] h-[420px] w-[420px] rounded-full bg-brand-500/35 blur-3xl"
      />
      <div className="wrap relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand-100">
              <Sparkles className="h-4 w-4 text-brand-300" />
              {s.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className={cn("mt-6 text-balance text-3xl leading-[1.3] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.25]", heading)}>
              {s.title}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-100/90">{s.text}</p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button onClick={() => openBooking("cosmetic")} size="lg" icon={<Sparkles />}>
                {s.cta}
              </Button>
              <Button href="#services" variant="ghost-light" size="lg" className="border border-white/20">
                {t.hero.ctaSecondary}
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="min-w-0 lg:col-span-6">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2.75rem] bg-white/5" />
            <div className="relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-white/15">
              <img src={smileImg} alt={s.imageAlt} className="h-full w-full object-cover" loading="lazy" />
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-brand-950/40 to-transparent" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
