import {
  Activity,
  Baby,
  CalendarCheck,
  ClipboardList,
  Clock,
  Crown,
  HeartPulse,
  MapPin,
  MessageCircle,
  Microscope,
  Navigation,
  Phone,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/content";

export const iconMap: Record<IconName, LucideIcon> = {
  stethoscope: Stethoscope,
  activity: Activity,
  sparkles: Sparkles,
  crown: Crown,
  syringe: Syringe,
  baby: Baby,
  smile: Smile,
  shield: ShieldCheck,
  message: MessageCircle,
  heart: HeartPulse,
  clock: Clock,
  phone: Phone,
  microscope: Microscope,
  clipboard: ClipboardList,
  calendar: CalendarCheck,
  mappin: MapPin,
  navigation: Navigation,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = iconMap[name] ?? Smile;
  // Slightly fuller rounded strokes: softer and easier to read at small sizes.
  return <Component className={className} strokeWidth={2.25} aria-hidden="true" />;
}

/** Instagram glyph drawn in the same line style as the rest of the icon set. */
export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}
