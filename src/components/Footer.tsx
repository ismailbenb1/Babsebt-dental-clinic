import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { useLang } from "@/lib/lang";
import { CLINIC } from "@/data/content";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-100/80">{t.footer.about}</p>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-bold text-white">{t.footer.links}</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {t.nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={go(n.id)} className="transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-bold text-white">{t.footer.contact}</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:${CLINIC.phoneIntl}`} className="flex items-center gap-2.5 transition-colors hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-brand-300" />
                <bdi>{CLINIC.phoneDisplay}</bdi>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <span>{t.map.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <span>{t.booking.info.hours.value}</span>
            </li>
            <li>
              <a
                href={CLINIC.mapsShort}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Navigation className="h-4 w-4 shrink-0 text-brand-300" />
                {t.map.directions}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col items-center justify-between gap-2 py-5 text-xs text-brand-100/70 sm:flex-row">
          <p>{t.footer.rights.replace("{year}", String(year))}</p>
          <p className="font-semibold text-brand-300">
            {CLINIC.name} · {CLINIC.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
