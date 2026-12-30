import { shareImage } from "@/lib/artwork";
import { localizeKnowledge, localizeProject, localizeService, type KnowledgePostRow, type ProjectRow, type ServiceRow } from "@/lib/content";
import { getKnowledgeMeta } from "@/lib/markdown";
import type { Lang } from "@/lib/i18n";

/**
 * Structured data for detail pages. Shared by the pages themselves and by the
 * build-time renderer so both always produce the same thing.
 */
export const SITE_URL = "https://perlamarine.com";
/** Shown in link previews when a page has no picture of its own. */
export const DEFAULT_IMAGE = "/perla-marine-paylasim.jpg";

const localPath = (path: string, lang: Lang) => (lang === "en" ? (path === "/" ? "/en" : `/en${path}`) : path);
const absolute = (url: string) => (url.startsWith("http") ? url : `${SITE_URL}${url}`);

function breadcrumb(lang: Lang, section: { path: string; tr: string; en: string }, name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: lang === "en" ? "Home" : "Ana Sayfa", item: `${SITE_URL}${localPath("/", lang)}` },
      { "@type": "ListItem", position: 2, name: lang === "en" ? section.en : section.tr, item: `${SITE_URL}${localPath(section.path, lang)}` },
      { "@type": "ListItem", position: 3, name, item: `${SITE_URL}${localPath(path, lang)}` },
    ],
  };
}

const organization = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Perla Marine", url: SITE_URL };

export function serviceSchemas(row: ServiceRow, lang: Lang) {
  const service = localizeService(row, lang);
  const path = `/hizmetler/${row.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: `${SITE_URL}${localPath(path, lang)}`,
      provider: { "@type": "LocalBusiness", "@id": `${SITE_URL}/#organization`, name: "Perla Marine", url: SITE_URL },
      areaServed: ["İzmir", "Bodrum", "Marmaris", "Kuşadası", "Antalya", "İstanbul"].map((name) => ({ "@type": "City", name })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: service.title,
        itemListElement: service.operations.map((operation) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: operation } })),
      },
    },
    breadcrumb(lang, { path: "/hizmetler", tr: "Hizmetler", en: "Services" }, service.title, path),
  ];
}

export function projectSchemas(row: ProjectRow, lang: Lang) {
  const project = localizeProject(row, lang);
  const path = `/projeler/${row.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.detail,
      image: [row.beforeImage, row.afterImage].filter(Boolean).map(absolute),
      url: `${SITE_URL}${localPath(path, lang)}`,
      author: organization,
      publisher: organization,
    },
    breadcrumb(lang, { path: "/projeler", tr: "Projeler", en: "Projects" }, project.title, path),
  ];
}

export function knowledgeSchemas(row: KnowledgePostRow, lang: Lang, image: string) {
  const article = localizeKnowledge(row, lang);
  const meta = getKnowledgeMeta(article);
  const path = `/teknik-bilgiler/${row.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: meta.description,
      image: absolute(shareImage(image)),
      datePublished: row.publishedAt,
      dateModified: row.updatedAt,
      inLanguage: lang === "en" ? "en" : "tr-TR",
      mainEntityOfPage: `${SITE_URL}${localPath(path, lang)}`,
      author: organization,
      publisher: organization,
    },
    breadcrumb(lang, { path: "/teknik-bilgiler", tr: "Teknik Bilgiler", en: "Technical Notes" }, article.title, path),
  ];
}

/** Adds the schemas to <head> and returns a cleanup function. */
export function mountSchemas(schemas: unknown[]) {
  const elements = schemas.map((schema) => {
    const element = document.createElement("script");
    element.type = "application/ld+json";
    element.dataset.pageSchema = "true";
    element.textContent = JSON.stringify(schema);
    document.head.appendChild(element);
    return element;
  });
  return () => elements.forEach((element) => element.remove());
}
