import { cn } from "@/utils/cn";
import { useLang } from "@/lib/lang";

interface Props {
  className?: string;
  light?: boolean;
}

/** "Bab Sebt" mark: a pointed city gate with a smile inside. */
export function Logo({ className, light = false }: Props) {
  const { t } = useLang();
  return (
    <a href="#home" className={cn("inline-flex min-w-0 items-center gap-2.5", className)} aria-label={t.brand.full}>
      <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0" aria-hidden="true">
        <path
          d="M9 46V27C9 13 16 6 24 2c8 4 15 11 15 25v19z"
          className={light ? "fill-brand-300" : "fill-brand-500"}
        />
        <path
          d="M16.5 28c2.6 7.4 12.4 7.4 15 0"
          fill="none"
          strokeWidth="3.6"
          strokeLinecap="round"
          className={light ? "stroke-brand-950" : "stroke-ink"}
        />
        <circle cx="24" cy="15" r="2" className={light ? "fill-brand-950/70" : "fill-ink/70"} />
      </svg>
      <span className="flex min-w-0 flex-col">
        <span
          className={cn(
            // Full line height: Alexandria's Arabic dots rise above the letter body and were clipped by `leading-none`.
            "truncate text-[21px] font-bold leading-[1.5]",
            light ? "text-white" : "text-brand-900",
          )}
        >
          {t.brand.short}
        </span>
        <span className={cn("mt-1 truncate text-xs leading-none", light ? "text-brand-100/80" : "text-ink-soft")}>
          {t.brand.sub}
        </span>
      </span>
    </a>
  );
}
