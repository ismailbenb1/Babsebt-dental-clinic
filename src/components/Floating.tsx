import { useEffect, useState } from "react";
import { ArrowUp, CalendarCheck, Phone } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLang } from "@/lib/lang";
import { useBooking } from "@/lib/booking";
import { CLINIC } from "@/data/content";
import { Button } from "@/components/ui/Button";

/** Always-visible call + booking bar on phones, so booking is one tap from anywhere. */
export function MobileBar() {
  const { t } = useLang();
  const { openBooking } = useBooking();
  return (
    <div className="persistent-bar fixed inset-x-0 bottom-0 z-40 border-t border-sand-200 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
      <div className="flex gap-3">
        {CLINIC.hasPhone && (
          <Button href={`tel:${CLINIC.phoneIntl}`} variant="outline" icon={<Phone />}>
            {t.mobileBar.call}
          </Button>
        )}
        <Button variant="primary" className="flex-1" onClick={() => openBooking()} icon={<CalendarCheck />}>
          {t.mobileBar.book}
        </Button>
      </div>
    </div>
  );
}

/** Appears after scrolling; sits above the mobile bar on small screens. */
export function BackToTop() {
  const { t } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={t.backToTop}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      tabIndex={show ? 0 : -1}
      className={cn(
        "fixed end-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-brand-500 text-ink shadow-soft transition-all duration-300 hover:bg-brand-400 bottom-24",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
