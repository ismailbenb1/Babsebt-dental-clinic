import { CalendarCheck, Clock, MapPin, MessageSquareText, Navigation, Phone } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLang } from "@/lib/lang";
import { useBooking } from "@/lib/booking";
import { CLINIC } from "@/data/content";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const CLOSED_DAYS: readonly number[] = CLINIC.closedDays;

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};

/** Contact, quick booking entry point, map and weekly opening hours. */
export function ContactSection() {
  const { t, lang, heading } = useLang();
  const { openBooking } = useBooking();
  const c = t.contact;
  const m = t.map;
  const info = t.booking.info;
  const days = t.booking.days;

  const now = new Date();
  const todayIndex = (now.getDay() + 1) % 7; // the days list starts on Saturday
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  const todayHours = CLINIC.hours[todayIndex];
  const openNow =
    !CLOSED_DAYS.includes(todayIndex) &&
    minutesNow >= toMinutes(todayHours.open) &&
    (todayHours.close === "00:00" || minutesNow < toMinutes(todayHours.close));

  const src = `https://www.google.com/maps?q=${encodeURIComponent(CLINIC.mapsQuery)}&z=16&hl=${lang}&output=embed`;

  const rows = [
    {
      icon: <Phone className="h-5 w-5" />,
      label: info.phone.label,
      value: CLINIC.phoneDisplay,
      action: info.phone.action,
      href: `tel:${CLINIC.phoneIntl}`,
      external: false,
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" className="h-5 w-5" aria-hidden="true">
          <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l2-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 8.5-8.5 8.4 8.4 0 0 1 8.4 8.5z" />
        </svg>
      ),
      label: info.whatsapp.label,
      value: CLINIC.phoneIntlDisplay,
      action: info.whatsapp.action,
      href: CLINIC.whatsapp,
      external: true,
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      label: info.address.label,
      value: info.address.value,
      action: info.address.action,
      href: CLINIC.mapsShort,
      external: true,
    },
  ];

  return (
    <section id="contact" className="pb-20 lg:pb-28">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Booking + contact card */}
          <Reveal className="min-w-0 lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-brand-900 p-6 text-brand-50 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -end-16 -top-16 h-56 w-56 rounded-full bg-brand-500/40 blur-2xl"
              />
              <div className="relative flex flex-1 flex-col">
                <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-brand-200">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                    <Icon name="mappin" className="h-[18px] w-[18px]" />
                  </span>
                  {c.eyebrow}
                </span>
                <h2 className={cn("mt-3 text-balance text-2xl leading-snug text-white sm:text-3xl", heading)}>{c.title}</h2>
                <p className="mt-3 leading-relaxed text-brand-100/90">{c.lead}</p>

                <div className="mt-6 grid gap-2.5">
                  <Button size="lg" className="w-full" onClick={() => openBooking()} icon={<CalendarCheck />}>
                    {c.bookCta}
                  </Button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Button
                      href={`tel:${CLINIC.phoneIntl}`}
                      variant="ghost-light"
                      size="lg"
                      className="border border-white/20"
                      icon={<Phone />}
                    >
                      {c.callCta}
                    </Button>
                    <Button
                      href={`sms:${CLINIC.phoneIntl}`}
                      variant="ghost-light"
                      size="lg"
                      className="border border-white/20"
                      icon={<MessageSquareText />}
                    >
                      {c.smsCta}
                    </Button>
                  </div>
                </div>

                <ul className="mt-6 space-y-4 border-t border-white/10 pt-6">
                  {rows.map((row) => (
                    <li key={row.label} className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                        {row.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-brand-200">{row.label}</p>
                        <bdi className="block text-base font-bold text-white">{row.value}</bdi>
                      </div>
                      <a
                        href={row.href}
                        target={row.external ? "_blank" : undefined}
                        rel={row.external ? "noopener noreferrer" : undefined}
                        className="max-w-[36%] pt-1 text-end text-sm font-semibold text-brand-200 hover:text-white hover:underline"
                      >
                        {row.action}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={100} className="min-w-0 lg:col-span-7">
            <div className="bg-zellige relative h-[320px] overflow-hidden rounded-3xl bg-sand-100 shadow-card ring-1 ring-black/5 sm:h-[400px] lg:h-full lg:min-h-[480px]">
              <iframe
                title={m.iframeTitle}
                src={src}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>

        {/* Weekly opening hours */}
        <Reveal delay={150} className="mt-6">
          <div className="rounded-3xl border border-sand-200 bg-white p-5 shadow-card sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                    <Clock className="h-[18px] w-[18px]" strokeWidth={2.25} />
                  </span>
                  {c.hoursTitle}
                </h3>
                <span className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-sand-100 px-3 py-1.5 text-sm font-semibold text-ink">
                  <span
                    className={cn("h-2 w-2 rounded-full", openNow ? "bg-success-500" : "bg-ink-muted")}
                    aria-hidden="true"
                  />
                  {openNow ? m.openNow : m.closedNow}
                </span>
              </div>
              <Button href={CLINIC.mapsShort} target="_blank" rel="noopener noreferrer" variant="outline" icon={<Navigation />}>
                {m.directions}
              </Button>
            </div>

            <ul className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-sand-200 bg-sand-200 sm:grid-cols-4 lg:grid-cols-7">
              {days.map((d, i) => {
                const closed = CLOSED_DAYS.includes(i);
                const today = i === todayIndex;
                const range = CLINIC.hours[i];
                return (
                  <li
                    key={d}
                    className={cn(
                      "flex items-center justify-between gap-3 bg-white px-4 py-3 text-sm sm:flex-col sm:items-start sm:justify-center sm:gap-1 lg:items-center lg:py-4 lg:text-center",
                      i === days.length - 1 && "sm:col-span-2 lg:col-span-1",
                      today ? "bg-brand-50 font-bold text-brand-900" : "text-ink",
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {d}
                      {today && (
                        <span className="rounded-full bg-brand-500 px-2 py-1 text-xs font-semibold leading-none text-ink">
                          {m.today}
                        </span>
                      )}
                    </span>
                    {closed ? (
                      <span className="font-semibold text-brand-800">{m.closed}</span>
                    ) : (
                      <bdi className="font-medium tabular-nums text-ink-soft">
                        {range.open} – {range.close}
                      </bdi>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {m.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
