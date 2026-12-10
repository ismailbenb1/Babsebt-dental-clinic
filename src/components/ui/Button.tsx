import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "accent" | "outline" | "ghost" | "white" | "ghost-light";
type Size = "md" | "lg";

export interface ButtonProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconEnd?: ReactNode;
  className?: string;
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  id?: string;
  "aria-label"?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  /* Golden button with dark text */
  primary:
    "bg-brand-500 text-ink shadow-[0_10px_24px_-10px_rgba(169,140,95,0.55)] hover:bg-brand-400 hover:-translate-y-0.5",
  /* Dark button, for golden backgrounds */
  accent: "bg-ink text-white hover:bg-brand-950 hover:-translate-y-0.5",
  outline: "border border-brand-600/50 bg-white text-brand-900 hover:border-brand-600 hover:bg-brand-50",
  ghost: "text-brand-900 hover:bg-brand-50",
  "ghost-light": "text-white/90 hover:bg-white/10 hover:text-white",
  white: "bg-white text-ink shadow-soft hover:bg-brand-50",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-7 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconEnd,
  className,
  children,
  href,
  target,
  rel,
  type = "button",
  disabled,
  onClick,
  id,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {icon && <span className="shrink-0 [&>svg]:h-[18px] [&>svg]:w-[18px]">{icon}</span>}
      <span>{children}</span>
      {iconEnd && <span className="shrink-0 [&>svg]:h-[18px] [&>svg]:w-[18px]">{iconEnd}</span>}
    </>
  );

  if (href) {
    return (
      <a id={id} href={href} target={target} rel={rel} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }
  return (
    <button id={id} type={type} disabled={disabled} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
