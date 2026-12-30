/**
 * Perla Marine: tekne ve yat bakım-onarım hizmetlerini, konuya özgü alt başlıklarla
 * anlaşılır ve taranabilir kartlar halinde sunar. İçerik /yonetim/hizmetler panelinden
 * yönetilen Supabase "services" tablosundan gelir.
 */
import { useEffect, useState } from "react";
import ResponsiveImage from "@/components/ResponsiveImage";
import { getPublishedServices, localizeService, type ServiceRow } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";
import { useInitialData } from "@/lib/initialData";
import {
  Anchor, ArrowUpRight, BatteryCharging, ClipboardCheck, Droplets, Factory,
  Radio, Sailboat, Settings2, Thermometer, Wrench, Wind, Zap, Shield, Compass,
  Ship, LifeBuoy, Cog, Gauge, Fuel, type LucideIcon,
} from "lucide-react";

export const ICON_OPTIONS: Record<string, LucideIcon> = {
  Anchor, BatteryCharging, ClipboardCheck, Droplets, Factory, Radio, Sailboat,
  Settings2, Thermometer, Wrench, Wind, Zap, Shield, Compass, Ship, LifeBuoy,
  Cog, Gauge, Fuel,
};

function resolveIcon(name: string): LucideIcon {
  return ICON_OPTIONS[name] ?? Wrench;
}

type ServiceGridProps = { expanded?: boolean };

export default function ServiceGrid({ expanded = false }: ServiceGridProps) {
  const { lang, toPath } = useLanguage();
  const [services, setServices] = useState<ServiceRow[] | null>(useInitialData("services") ?? null);
  useEffect(() => {
    let mounted = true;
    getPublishedServices().then((data) => { if (mounted) setServices(data); }).catch(() => { if (mounted) setServices((current) => current ?? []); });
    return () => { mounted = false; };
  }, []);

  const items = services ? (expanded ? services : services.slice(0, 4)).map((service) => localizeService(service, lang)) : [];

  if (services === null) {
    // Mixed cards (some with, some without a picture) look broken; show pictures
  // only once every service has one.
  const showPictures = items.every((item) => item.image);

  return (
      <div className={`service-grid ${expanded ? "service-grid--expanded" : ""}`}>
        {[0, 1, 2, 3].map((index) => <div className="home-content-skeleton" key={`service-skeleton-${index}`} aria-hidden="true" />)}
      </div>
    );
  }

  if (services.length === 0) {
    return <p className="home-content-empty">{lang === "en" ? "No published services yet." : "Henüz yayınlanmış hizmet bulunmuyor."}</p>;
  }

  // Mixed cards (some with, some without a picture) look broken; show pictures
  // only once every service has one.
  const showPictures = items.every((item) => item.image);

  return (
      <div className={`service-grid ${expanded ? "service-grid--expanded" : ""}`}>
        {items.map((item) => {
          const Icon = resolveIcon(item.icon);
          return (
            <a className="service-card service-card--interactive" href={toPath(`/hizmetler/${item.slug}`)} id={item.slug} key={item.slug}>
              {showPictures && item.image && <div className="service-card__media"><ResponsiveImage className="service-card__image" src={item.image} alt="" sizes="(max-width: 680px) 100vw, 390px" width={1600} height={900} /></div>}
              <div className="service-card__body"><div className="service-card__topline"><span className="service-card__signal"><Icon size={20} strokeWidth={1.55} aria-hidden="true" /></span><span className="service-card__rule" aria-hidden="true" /></div><h2>{item.title}</h2><p>{item.description}</p><ul className="service-card__subtopics">{item.subtopics.slice(0, 6).map((subtopic) => <li key={subtopic}>{subtopic}</li>)}</ul><span className="service-card__more">{lang === "en" ? "See the scope" : "Kapsamı görün"} <ArrowUpRight size={14} aria-hidden="true" /></span></div>
            </a>
          );
        })}
      </div>
  );
}
