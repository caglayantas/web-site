import { useEffect } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";

export default function NotFound() {
  const { t, lang, toPath } = useLanguage();

  // The server already answers 404 for unknown addresses; this covers the
  // cases where the visitor gets here without a full page load.
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${t("404.title")} | Perla Marine`;
    const robots = document.querySelector('meta[name="robots"]');
    const previousRobots = robots?.getAttribute("content") ?? "";
    robots?.setAttribute("content", "noindex, follow");
    return () => {
      document.title = previousTitle;
      robots?.setAttribute("content", previousRobots);
    };
  }, [t]);

  return (
    <section className="not-found">
      <p className="not-found__code">404</p>
      <h1>{t("404.title")}</h1>
      <p>{t("404.text")}</p>
      <div className="not-found__actions">
        <a className="button button--navy" href={toPath("/")}>{t("404.cta")}</a>
        <a className="text-link text-link--dark" href={toPath("/hizmetler")}>{t("nav.services")} <ArrowUpRight size={14} /></a>
        <a className="text-link text-link--dark" href={CONTACT.phoneUrl} aria-label={lang === "en" ? "Call Perla Marine" : "Perla Marine’i arayın"}><Phone size={14} aria-hidden="true" /> {CONTACT.phoneDisplay}</a>
      </div>
    </section>
  );
}
