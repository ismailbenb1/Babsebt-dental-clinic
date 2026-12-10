import { cn } from "@/utils/cn";
import { useLang } from "@/lib/lang";
import type { IconName } from "@/data/content";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

interface Props {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "start" | "center";
  className?: string;
  /** Soft round icon shown before the eyebrow. */
  icon?: IconName;
}

export function SectionHeading({ eyebrow, title, lead, align = "start", className, icon }: Props) {
  const { heading } = useLang();
  const centered = align === "center";
  return (
    <Reveal className={cn("max-w-2xl", centered && "mx-auto text-center", className)}>
      <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-brand-800">
        {icon ? (
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-brand-800">
            <Icon name={icon} className="h-[18px] w-[18px]" />
          </span>
        ) : (
          <span className="h-px w-7 bg-brand-700/70" aria-hidden="true" />
        )}
        {eyebrow}
        {centered && !icon && <span className="h-px w-7 bg-brand-700/70" aria-hidden="true" />}
      </span>
      <h2
        className={cn(
          "mt-3 text-balance text-[1.7rem] leading-[1.35] sm:text-4xl sm:leading-[1.25]",
          heading,
          "text-ink",
        )}
      >
        {title}
      </h2>
      {lead && <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{lead}</p>}
    </Reveal>
  );
}
