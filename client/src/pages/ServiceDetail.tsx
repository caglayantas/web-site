import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowUpRight, FileText, Phone } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import { getPublishedServiceBySlug, getPublishedKnowledgePosts, localizeService, localizeKnowledge, type ServiceRow, type KnowledgePostRow } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";
import ResponsiveImage from "@/components/ResponsiveImage";
import NotFound from "@/pages/NotFound";
import { updateHreflangTags } from "@/lib/seo";
import { SITE_URL, mountSchemas, serviceSchemas } from "@/lib/schema";
import { useInitialData } from "@/lib/initialData";
import { SERVICE_SLUG_TO_CATEGORY } from "@/lib/serviceCategories";


export default function ServiceDetail() {
  const [location] = useLocation();
  const { lang, toPath, stripLang } = useLanguage();
  const slug = stripLang(location).split("/hizmetler/")[1] ?? "";
  const [data, setData] = useState<ServiceRow | null | undefined>(useInitialData("service"));
  const [posts, setPosts] = useState<KnowledgePostRow[]>(useInitialData("posts") ?? []);
  const category = SERVICE_SLUG_TO_CATEGORY[slug];
  const relatedPosts = category ? posts.filter((post) => post.category === category).slice(0, 3) : [];

  useEffect(() => {
    getPublishedKnowledgePosts().then(setPosts).catch(() => {});
  }, []);

  useEffect(() => {
    if (!slug) return;
    let mounted = true;
    setData((current) => (current?.slug === slug ? current : undefined));
    getPublishedServiceBySlug(slug).then((service) => { if (mounted) setData(service); }).catch(() => { if (mounted) setData((current) => current ?? null); });
    return () => { mounted = false; };
  }, [slug]);

  useEffect(() => {
    if (!data) return;
    const service = localizeService(data, lang);
    const canonicalUrl = `${SITE_URL}${toPath(`/hizmetler/${data.slug}`)}`;
    updateHreflangTags(`/hizmetler/${data.slug}`);
    const title = `${service.title} | Perla Marine`;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", service.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", service.description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
    if (data.image) document.querySelector('meta[property="og:image"]')?.setAttribute("content", `${window.location.origin}${data.image}`);

    const unmountSchemas = mountSchemas(serviceSchemas(data, lang));

    return () => {
      unmountSchemas();
      document.title = lang === "en" ? "Perla Marine | Boat & Yacht Maintenance and Repair" : "Perla Marine | Tekne ve Yat Bakım-Onarım";
    };
  }, [data, lang]);

  if (data === undefined) return <div className="corporate-page"><div className="corporate-intro"><p>{lang === "en" ? "Loading service…" : "Hizmet yükleniyor…"}</p></div></div>;
  if (!data) return <NotFound />;

  const service = localizeService(data, lang);
  const t = {
    back: lang === "en" ? "Back to Services" : "Hizmetlere dön",
    scopeLabel: lang === "en" ? "What we check and do" : "Neleri kontrol ediyor, ne yapıyoruz",
    subtopicsLabel: lang === "en" ? "This service covers" : "Bu hizmet kapsamında",
    cta: service.cta || (lang === "en" ? "Request this service" : "Bu hizmeti talep edin"),
  };

  return (
    <div className="corporate-page project-post-page">
      <article className="project-post">
        <Link href={toPath("/hizmetler")} className="text-link text-link--dark"><ArrowLeft size={16} /> {t.back}</Link>
        <header className="project-post__header">
          <p className="eyebrow">{service.eyebrow}</p>
          <h1>{service.title}</h1>
          <p>{service.description}</p>
        </header>

        {service.image && <ResponsiveImage className="service-post__image" src={service.image} alt="" sizes="(max-width: 900px) 100vw, 900px" width={1600} height={900} loading="eager" />}

        {service.intro && <p className="service-page__intro">{service.intro}</p>}

        <div className="service-page__scope">
          {service.subtopics.length > 0 && (
            <section>
              <h2>{t.subtopicsLabel}</h2>
              <ul>{service.subtopics.map((subtopic) => <li key={subtopic}>{subtopic}</li>)}</ul>
            </section>
          )}
          {service.operations.length > 0 && (
            <section>
              <h2>{t.scopeLabel}</h2>
              <ul>{service.operations.map((operation) => <li key={operation}>{operation}</li>)}</ul>
            </section>
          )}
        </div>

        {service.note && <p className="service-page__note">{service.note}</p>}

        {relatedPosts.length > 0 && (
          <section className="service-post__related-articles">
            <h2>{lang === "en" ? "Related technical notes" : "İlgili teknik bilgiler"}</h2>
            <div className="service-post__related-list">
              {relatedPosts.map((post) => {
                const localized = localizeKnowledge(post, lang);
                return (
                  <Link key={post.slug} href={toPath(`/teknik-bilgiler/${post.slug}`)} className="service-post__related-item">
                    <FileText size={16} aria-hidden="true" />
                    <span>{localized.title}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        <footer className="project-post__footer">
          <Link href={`${toPath("/iletisim")}?kategori=${encodeURIComponent(data.title)}`} className="button button--gold">{t.cta} <ArrowUpRight size={16} /></Link>
          <a href={CONTACT.phoneUrl} className="text-link text-link--dark"><Phone size={14} aria-hidden="true" /> {CONTACT.phoneDisplay}</a>
        </footer>
      </article>
    </div>
  );
}
