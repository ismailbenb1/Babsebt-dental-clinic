import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import QRCode from "qrcode";
import {
  CalendarDays,
  MessageSquareText,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Phone,
  RotateCcw,
  Stethoscope,
  User,
  X,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { useLang } from "@/lib/lang";
import { useBooking } from "@/lib/booking";
import { CLINIC } from "@/data/content";
import { Button } from "@/components/ui/Button";

const CLOSED_DAYS: readonly number[] = CLINIC.closedDays;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
const DESKTOP_QUERY = "(min-width: 1024px)";

type Errors = { name?: string; phone?: string };

/** Global booking dialog: mounted once, opened from any call-to-action on the page. */
export function QuickBook() {
  const { isOpen, openCount, serviceId, closeBooking } = useBooking();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen, closeBooking]);

  if (!isOpen) return null;
  return <BookingSheet key={openCount} initialService={serviceId} onClose={closeBooking} />;
}

interface SheetProps {
  initialService: string | null;
  onClose: () => void;
}

function BookingSheet({ initialService, onClose }: SheetProps) {
  const { t, heading } = useLang();
  const b = t.book;
  const days = t.booking.days;

  const [service, setService] = useState<string>(initialService ?? "any");
  const [day, setDay] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const todayIndex = (new Date().getDay() + 1) % 7; // the days list starts on Saturday

  /** Bookable days ordered from today onwards, so the nearest days come first. */
  const openDays = useMemo(() => {
    const start = CLOSED_DAYS.includes(todayIndex) ? (todayIndex + 1) % days.length : todayIndex;
    const list: string[] = [];
    for (let k = 0; k < days.length; k += 1) {
      const index = (start + k) % days.length;
      if (!CLOSED_DAYS.includes(index)) list.push(days[index]);
    }
    return list;
  }, [days, todayIndex]);

  // Move focus into the dialog on open and give it back on close.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    return () => previous?.focus?.();
  }, []);

  const trapFocus = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (el) => el.offsetParent !== null,
    );
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || active === panelRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const serviceLabel = t.services.items.find((s) => s.id === service)?.title ?? b.anyService;
  /** Everything the patient gives us: name, phone, service and day. */
  const details: Array<[string, string]> = [
    [b.nameLabel, name.trim()],
    [b.phoneLabel, phone.trim()],
    [b.serviceLabel, serviceLabel],
    [b.dayLabel, day || b.anytime],
  ];
  const requestText = [b.waIntro, "", ...details.map(([label, value]) => `${label}: ${value}`)].join("\n");
  const smsUrl = `sms:${CLINIC.phoneIntl}?body=${encodeURIComponent(requestText)}`;

  const submit = () => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = b.errors.name;
    const digits = phone.replace(/\D/g, "");
    if (!/^0[567]\d{8}$/.test(digits) && !/^213[567]\d{8}$/.test(digits)) next.phone = b.errors.phone;
    setErrors(next);
    if (next.name) {
      nameRef.current?.focus();
      return;
    }
    if (next.phone) {
      phoneRef.current?.focus();
      return;
    }

    const url = `${CLINIC.whatsapp}?text=${encodeURIComponent(requestText)}`;
    setSentUrl(url);
    if (window.matchMedia(DESKTOP_QUERY).matches) {
      // Computers usually have no WhatsApp at hand: show a code to scan with the phone instead.
      QRCode.toDataURL(url, {
        width: 360,
        margin: 1,
        errorCorrectionLevel: "L",
        color: { dark: "#2a1d10", light: "#ffffff" },
      })
        .then((dataUrl) => setQr(dataUrl))
        .catch(() => setQr(null));
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const copyRequest = () => {
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard.writeText(requestText).then(() => setCopied(true)).catch(() => {});
  };

  const legend = (IconComponent: typeof Clock, label: string) => (
    <legend className="flex items-center gap-1.5 text-sm font-semibold text-ink">
      <IconComponent className="h-4 w-4 text-brand-600" aria-hidden="true" />
      {label}
    </legend>
  );

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-4">
      <div
        className="overlay-in absolute inset-0 bg-[#2a1d10]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quickbook-title"
        tabIndex={-1}
        onKeyDown={trapFocus}
        className="sheet-panel sheet-in relative w-full max-w-lg overflow-hidden rounded-t-3xl bg-white shadow-2xl outline-none sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={b.close}
          className="absolute end-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-sand-100 text-ink-soft transition-colors hover:bg-brand-50 hover:text-brand-900"
        >
          <X className="h-5 w-5" />
        </button>

        {sentUrl ? (
          <>
            {/* ---------- Request summary ---------- */}
            <div className="animate-pop min-h-0 flex-1 overflow-y-auto px-5 pb-4 pt-12 text-center sm:px-7 sm:pb-5 sm:pt-14">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <h2 id="quickbook-title" className={cn("mt-3 text-2xl leading-snug text-ink", heading)}>
                {b.successTitle}
              </h2>
              <p className="mx-auto mt-2 max-w-sm leading-relaxed text-ink-soft">{b.successText}</p>

              {qr && (
                <div className="mx-auto mt-4 inline-flex flex-col items-center rounded-2xl border border-sand-200 bg-white p-3">
                  <img src={qr} alt={b.qrAlt} width={160} height={160} className="h-40 w-40" />
                  <p className="mt-2 max-w-[250px] text-xs font-medium leading-relaxed text-ink-soft">{b.qrCaption}</p>
                </div>
              )}

              <div className="mx-auto mt-4 max-w-sm rounded-2xl border border-sand-200 bg-sand-100 p-4 text-start text-sm">
                <p className="mb-2 text-xs font-semibold text-brand-700">{b.requestTitle}</p>
                {details.map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-4 border-t border-sand-200 py-1.5 first-of-type:border-t-0">
                    <span className="shrink-0 text-ink-muted">{key}</span>
                    <bdi className="break-words text-end font-semibold text-ink">{value}</bdi>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={copyRequest}
                  className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
                >
                  {copied ? <Check className="h-4 w-4" strokeWidth={3} /> : <Copy className="h-4 w-4" />}
                  {copied ? b.copied : b.copy}
                </button>
              </div>
            </div>

            {/* ---------- Send ---------- */}
            <div className="shrink-0 border-t border-sand-200 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-7 sm:pb-5">
              <div className="flex flex-col gap-2.5">
                <Button
                  href={sentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="lg"
                  className="w-full"
                  icon={<MessageCircle />}
                >
                  {b.openWhatsApp}
                </Button>
                <Button href={`tel:${CLINIC.phoneIntl}`} variant="outline" size="lg" className="w-full" icon={<Phone />}>
                  {b.callClinic} · <bdi>{CLINIC.phoneDisplay}</bdi>
                </Button>
                <Button href={smsUrl} variant="outline" size="lg" className="w-full" icon={<MessageSquareText />}>
                  {b.sendSms}
                </Button>
                <Button href={smsUrl} variant="outline" size="lg" className="w-full" icon={<MessageSquareText />}>
                  {b.sendSms}
                </Button>
              </div>
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setSentUrl(null);
                    setQr(null);
                    setCopied(false);
                  }}
                  className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
                >
                  <RotateCcw className="h-4 w-4" />
                  {b.edit}
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* ---------- Booking form ---------- */}
            <form
              id="qb-form"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
              className="min-h-0 flex-1 overflow-y-auto px-5 pt-3 sm:px-7 sm:pt-7"
            >
              <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-sand-200 sm:hidden" aria-hidden="true" />
              <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-900">
                <Clock className="h-4 w-4" />
                {b.subtitle}
              </p>
              <h2 id="quickbook-title" className={cn("mt-3 text-2xl leading-snug text-ink", heading)}>
                {b.title}
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="qb-name" className="text-sm font-semibold text-ink">
                    {b.nameLabel}
                  </label>
                  <div className="relative mt-1.5">
                    <User
                      className="pointer-events-none absolute start-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-muted"
                      aria-hidden="true"
                    />
                    <input
                      ref={nameRef}
                      id="qb-name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                      }}
                      placeholder={b.namePlaceholder}
                      autoComplete="name"
                      maxLength={60}
                      aria-invalid={Boolean(errors.name)}
                      className={cn("field icon-pad", errors.name && "field-error")}
                    />
                  </div>
                  {errors.name && <p className="text-xs font-semibold text-danger-600">{errors.name}</p>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="qb-phone" className="text-sm font-semibold text-ink">
                    {b.phoneLabel}
                  </label>
                  <div className="relative mt-1.5">
                    <Phone
                      className="pointer-events-none absolute start-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-muted"
                      aria-hidden="true"
                    />
                    <input
                      ref={phoneRef}
                      id="qb-phone"
                      type="tel"
                      inputMode="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
                      }}
                      placeholder={b.phonePlaceholder}
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      className={cn("field icon-pad", errors.phone && "field-error")}
                    />
                  </div>
                  {errors.phone && <p className="text-xs font-semibold text-danger-600">{errors.phone}</p>}
                </div>
              </div>

              <fieldset className="mt-5">
                {legend(Stethoscope, b.serviceLabel)}
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <Chip className="sm:col-span-2" selected={service === "any"} onClick={() => setService("any")}>
                    {b.anyService}
                  </Chip>
                  {t.services.items.map((s) => (
                    <Chip key={s.id} selected={service === s.id} onClick={() => setService(s.id)}>
                      {s.title}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              <fieldset className="mb-2 mt-4">
                {legend(CalendarDays, b.dayLabel)}
                <div className="mt-2 grid grid-cols-4 gap-2">
                  <Chip className="col-span-2" selected={day === ""} onClick={() => setDay("")}>
                    {b.anytime}
                  </Chip>
                  {openDays.map((d) => (
                    <Chip key={d} className="px-1.5" selected={day === d} onClick={() => setDay(d)}>
                      {d}
                    </Chip>
                  ))}
                </div>
                <p className="mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed text-ink-muted">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {b.hoursHint}
                </p>
              </fieldset>

              <button type="submit" className="sr-only" aria-label={b.confirm} />
            </form>

            <div className="shrink-0 border-t border-sand-200 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-7 sm:pb-5">
              <Button size="lg" className="w-full" onClick={submit} icon={<MessageCircle />}>
                {b.confirm}
              </Button>
              <div className="mt-1 grid grid-cols-2 gap-1">
                <a
                  href={`tel:${CLINIC.phoneIntl}`}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50"
                >
                  <Phone className="h-4 w-4" />
                  <span>{b.orCall}</span>
                  <bdi>{CLINIC.phoneDisplay}</bdi>
                </a>
                <a
                  href={smsUrl}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50"
                >
                  <MessageSquareText className="h-4 w-4" />
                  <span>{b.orSms}</span>
                  <bdi>{CLINIC.phoneDisplay}</bdi>
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

interface ChipProps {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}

function Chip({ selected, onClick, children, className }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-10 w-full cursor-pointer items-center justify-center rounded-full border px-3 text-sm font-semibold transition-colors active:scale-[0.97]",
        selected
          ? "border-brand-500 bg-brand-500 text-ink"
          : "border-sand-200 bg-sand-100 text-ink hover:border-brand-400 hover:bg-brand-50",
        className,
      )}
    >
      {children}
    </button>
  );
}
