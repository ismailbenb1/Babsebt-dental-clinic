import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLang } from "@/lib/lang";
import { CLINIC } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function Faq() {
  const { t, lang } = useLang();
  const f = t.faq;
  const [open, setOpen] = useState<number | null>(0);
  const question = lang === "fr" ? "Bonjour, j'ai une question :" : "مرحباً، لديّ سؤال:";
  const nudgeHref = CLINIC.hasPhone
    ? `${CLINIC.whatsapp}?text=${encodeURIComponent(question)}`
    : CLINIC.mapsShort;

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-4">
          <SectionHeading eyebrow={f.eyebrow} title={f.title} lead={f.lead} icon="message" />
          <Reveal delay={120}>
            <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50 p-5">
              <h3 className="font-bold text-ink">{f.nudge.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{f.nudge.text}</p>
              <Button
                href={nudgeHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="mt-4"
                icon={<MessageCircle />}
              >
                {f.nudge.cta}
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="min-w-0 lg:col-span-8">
          <Reveal>
            <div className="divide-y divide-sand-200 rounded-2xl border border-sand-200 bg-white shadow-card">
              {f.items.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.q} className="px-5 sm:px-6">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-btn-${i}`}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-start"
                    >
                      <span
                        className={cn(
                          "text-[17px] font-semibold leading-snug transition-colors",
                          isOpen ? "text-brand-800" : "text-ink",
                        )}
                      >
                        {item.q}
                      </span>
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "rotate-180 border-brand-500 bg-brand-500 text-ink"
                            : "border-brand-200 text-brand-800",
                        )}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-out",
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 leading-relaxed text-ink-soft">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
