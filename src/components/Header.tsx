import { useEffect, useState, type MouseEvent } from "react";
import { CalendarCheck, Clock, Languages, MapPin, Menu, Phone, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLang } from "@/lib/lang";
import { useBooking } from "@/lib/booking";
import { CLINIC } from "@/data/content";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

const DESKTOP_NAV_MIN = 1280;

export function Header() {
  const { t, toggle } = useLang();
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const ids = t.nav.map((n) => n.id);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= DESKTOP_NAV_MIN) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const go = (id: string) => (e: MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    try {
      history.replaceState(null, "", `#${id}`);
    } catch {
      /* sandboxed */
    }
  };

  return (
    <>
      {/* Top information bar */}
      <div className="hidden bg-brand-900 text-brand-100 md:block">
        <div className="wrap flex h-10 items-center justify-between gap-6 text-[13px]">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${CLINIC.phoneIntl}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              <bdi>{CLINIC.phoneDisplay}</bdi>
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" />
              {t.topbar.address}
            </span>
          </div>
          <span className="flex min-w-0 items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <bdi className="truncate">{t.topbar.open}</bdi>
          </span>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "bg-sand-50/90 shadow-[0_1px_0_0_rgba(42,33,28,0.06)] backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center gap-1 min-[1280px]:flex" aria-label={t.menu}>
            {t.nav.map((n) => {
              const isActive = active === n.id;
              return (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={go(n.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-lg px-3.5 py-2 text-[15px] font-medium transition-colors cursor-pointer",
                    isActive ? "text-brand-900" : "text-ink-soft hover:bg-brand-50 hover:text-ink",
                  )}
                >
                  {n.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand-600 transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={t.langAria}
              className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-sand-200 bg-white px-3.5 text-sm font-semibold text-brand-900 transition-colors hover:border-brand-400 hover:bg-brand-50 active:scale-[0.97]"
            >
              <Languages className="h-4 w-4" />
              <span>{t.langLabel}</span>
            </button>
            <Button onClick={() => openBooking()} variant="primary" className="hidden sm:inline-flex" icon={<CalendarCheck />}>
              {t.header.cta}
            </Button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? t.close : t.menu}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-sand-200 bg-white text-ink transition-colors hover:bg-brand-50 min-[1280px]:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu (outside the header so backdrop-filter cannot trap it) */}
      <div
        className={cn(
          "fixed inset-x-0 top-[68px] bottom-0 z-40 bg-sand-50 transition-all duration-300 min-[1280px]:hidden",
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="wrap flex h-full flex-col overflow-y-auto pb-28 pt-4">
          <nav className="flex flex-col gap-1" aria-label={t.menu}>
            {t.nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={go(n.id)}
                tabIndex={open ? 0 : -1}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-semibold transition-colors",
                  active === n.id ? "bg-brand-500 text-ink" : "text-ink hover:bg-brand-50",
                )}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto space-y-3 pt-6">
            <div className="rounded-2xl border border-sand-200 bg-white p-4 text-sm text-ink-soft">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-brand-700" />
                {t.topbar.address}
              </p>
              <p className="mt-2 flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-brand-700" />
                <bdi>{t.topbar.open}</bdi>
              </p>
              <a href={`tel:${CLINIC.phoneIntl}`} className="mt-2 flex items-center gap-2 font-semibold text-brand-900">
                <Phone className="h-4 w-4 shrink-0" />
                <bdi>{CLINIC.phoneDisplay}</bdi>
              </a>
            </div>
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              icon={<CalendarCheck />}
              onClick={() => {
                setOpen(false);
                openBooking();
              }}
            >
              {t.header.cta}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
