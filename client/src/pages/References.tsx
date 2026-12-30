import { Link } from "wouter";
import { useEffect, useState } from "react";
import { ArrowUpRight, Award } from "lucide-react";
import PageHero from "@/components/PageHero";
import { useLanguage } from "@/lib/i18n";
import { getPublishedClientReferences, localizeClientReference, type ClientReferenceRow } from "@/lib/content";
import { updateHreflangTags } from "@/lib/seo";
import { useInitialData } from "@/lib/initialData";

const SITE_URL = "https://perlamarine.com";

export default function References() {
  const { lang, toPath } = useLanguage();
  const [data, setData] = useState<ClientReferenceRow[] | null>(useInitialData("references") ?? null);
  useEffect(() => {
    getPublishedClientReferences().then(setData).catch(() => setData((current) => current ?? []));
  }, []);
  const references = data ? data.map((r) => localizeClientReference(r, lang)) : null;

  useEffect(() => {
    const title = lang === "en"
      ? "References — Companies We've Worked With | Perla Marine"
      : "Referanslarımız — Çalıştığımız Firmalar | Perla Marine";
    const description = lang === "en"
      ? "See the companies and boat owners Perla Marine has worked with, and the maintenance and repair scope carried out for each."
      : "Perla Marine'in çalıştığı firmaları ve tekne sahiplerini, onlar için gerçekleştirdiği bakım ve onarım kapsamını inceleyin.";
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `${SITE_URL}${toPath("/referanslarimiz")}`);
    updateHreflangTags("/referanslarimiz");
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", `${SITE_URL}${toPath("/referanslarimiz")}`);
    return () => { document.title = lang === "en" ? "Perla Marine | Boat & Yacht Maintenance and Repair" : "Perla Marine | Tekne ve Yat Bakım-Onarım"; };
  }, [lang]);

  return (
    <>
      <PageHero
        eyebrow={lang === "en" ? "References" : "Referanslarımız"}
        title={lang === "en" ? "Companies we work with" : "Birlikte çalıştığımız firmalar"}
        intro={lang === "en"
          ? "We publish a company's name and logo only with its written permission."
          : "Bir firmanın adını ve logosunu yalnızca yazılı izniyle yayınlıyoruz."}
      />
      <section className="section">
        {references === null ? (
          <p className="home-content-empty">{lang === "en" ? "Loading references…" : "Referanslar yükleniyor…"}</p>
        ) : references.length === 0 ? (
          <p className="home-content-empty">{lang === "en" ? "References will be listed here once the companies give permission." : "Referanslar, firmaların izniyle burada yer alacak."}</p>
        ) : (
          <div className="references-grid">
            {references.map((reference) => (
              <article className="references-grid__card" key={reference.id}>
                <div className="references-grid__logo">
                  {reference.logo ? <img src={reference.logo} alt={reference.companyName} loading="lazy" decoding="async" /> : <Award size={26} aria-hidden="true" />}
                </div>
                {reference.showCompanyName && <h3>{reference.companyName}</h3>}
                {reference.showWorkSummary && reference.workSummary && <p>{reference.workSummary}</p>}
                {reference.website && (
                  <a className="text-link text-link--dark" href={reference.website} target="_blank" rel="noopener noreferrer">
                    {lang === "en" ? "Visit website" : "Web sitesini ziyaret et"} <ArrowUpRight size={14} />
                  </a>
                )}
              </article>
            ))}
          </div>
        )}

        <div className="service-regions-cta">
          <p>{lang === "en" ? "You can also see the work itself: photos and scope on the projects page." : "Yaptığımız işlerin fotoğraflarını ve kapsamını projeler sayfasında görebilirsiniz."}</p>
          <Link className="button button--gold" href={toPath("/projeler")}>{lang === "en" ? "See the projects" : "Projeleri görün"} <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
