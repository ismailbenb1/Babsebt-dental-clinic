import { useLang } from "@/lib/lang";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

export function QuickInfo() {
  const { t } = useLang();
  return (
    <section className="relative z-10 -mt-8 lg:-mt-12" aria-label={t.brand.full}>
      <div className="wrap">
        <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-sand-200 shadow-card ring-1 ring-black/5 lg:grid-cols-4">
          {t.quick.map((item) => {
            const external = item.href.startsWith("http");
            return (
              <a
                key={item.label}
                href={item.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex flex-col gap-2 bg-white p-5 transition-colors hover:bg-brand-50 sm:flex-row sm:items-start sm:gap-3.5 sm:p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-800 transition-colors group-hover:bg-brand-500 group-hover:text-ink">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-ink-muted">{item.label}</span>
                  <bdi className="block text-[15px] font-bold leading-snug text-ink">{item.value}</bdi>
                </span>
              </a>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
