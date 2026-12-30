import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { getPublishedKnowledgePostBySlug, localizeKnowledge, type KnowledgePostRow } from "@/lib/content";
import { getKnowledgeMeta, renderKnowledgeBody } from "@/lib/markdown";
import ResponsiveImage from "@/components/ResponsiveImage";
import { useLanguage } from "@/lib/i18n";
import NotFound from "@/pages/NotFound";
import ShareButtons from "@/components/ShareButtons";
import { updateHreflangTags } from "@/lib/seo";
import { DEFAULT_IMAGE, SITE_URL, knowledgeSchemas, mountSchemas } from "@/lib/schema";
import { useInitialData } from "@/lib/initialData";
import { CATEGORY_TO_SERVICE_SLUG } from "@/lib/serviceCategories";

const FONT_SIZES = ["sm", "md", "lg", "xl"] as const;
type FontSize = (typeof FONT_SIZES)[number];

function estimateReadingMinutes(body: string) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const article = document.querySelector(".knowledge-post__body");
        if (!article) return;
        const rect = article.getBoundingClientRect();
        const total = rect.height - window.innerHeight * 0.5;
        const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
        setProgress(total > 0 ? Math.min(100, (scrolled / total) * 100) : 0);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); };
  }, []);
  return <div className="knowledge-post__progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}

function FontSizeControl({ size, onChange, label }: { size: FontSize; onChange: (size: FontSize) => void; label: string }) {
  const index = FONT_SIZES.indexOf(size);
  return (
    <div className="knowledge-post__font-control" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(FONT_SIZES[Math.max(0, index - 1)])} disabled={index === 0} aria-label="A-"><span aria-hidden="true">A−</span></button>
      <span aria-hidden="true">Aa</span>
      <button type="button" onClick={() => onChange(FONT_SIZES[Math.min(FONT_SIZES.length - 1, index + 1)])} disabled={index === FONT_SIZES.length - 1} aria-label="A+"><span aria-hidden="true">A+</span></button>
    </div>
  );
}

export default function KnowledgePost() {
  const [location] = useLocation();
  const { lang, toPath, stripLang } = useLanguage();
  const slug = stripLang(location).split("/teknik-bilgiler/")[1] ?? "";
  const [data, setData] = useState<KnowledgePostRow | null | undefined>(useInitialData("post"));
  const [fontSize, setFontSize] = useState<FontSize>("md");

  useEffect(() => {
    if (!slug) return;
    let mounted = true;
    setData((current) => (current?.slug === slug ? current : undefined));
    getPublishedKnowledgePostBySlug(slug).then((post) => { if (mounted) setData(post); }).catch(() => { if (mounted) setData((current) => current ?? null); });
    return () => { mounted = false; };
  }, [slug]);

  // Read after mount: the prerendered HTML always uses the default size.
  useEffect(() => {
    const stored = localStorage.getItem("knowledge-font-size") as FontSize | null;
    if (stored && FONT_SIZES.includes(stored)) setFontSize(stored);
  }, []);
  const changeFontSize = (size: FontSize) => { setFontSize(size); localStorage.setItem("knowledge-font-size", size); };

  useEffect(() => {
    if (!data) return;
    const article = localizeKnowledge(data, lang);
    const meta = getKnowledgeMeta(article);
    const canonicalUrl = `${SITE_URL}${toPath(`/teknik-bilgiler/${data.slug}`)}`;
    updateHreflangTags(`/teknik-bilgiler/${data.slug}`);
    const imageUrl = data.coverImage || DEFAULT_IMAGE;
    const pageTitle = meta.title.toLowerCase().includes("perla marine") ? meta.title : `${meta.title} | Perla Marine`;
    document.title = pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", meta.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", meta.description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", imageUrl.startsWith("http") ? imageUrl : `${window.location.origin}${imageUrl}`);
    const unmountSchemas = mountSchemas(knowledgeSchemas(data, lang, imageUrl));
    return () => { unmountSchemas(); document.title = lang === "en" ? "Perla Marine | Boat & Yacht Maintenance and Repair" : "Perla Marine | Tekne ve Yat Bakım-Onarım"; };
  }, [data, lang]);

  if (data === undefined) return <div className="corporate-page"><div className="corporate-intro"><p>{lang === "en" ? "Loading technical note…" : "Teknik bilgi yükleniyor…"}</p></div></div>;
  if (!data) return <NotFound />;

  const article = localizeKnowledge(data, lang);
  const bodyHtml = renderKnowledgeBody(article.body);
  const readingMinutes = estimateReadingMinutes(article.body);
  const t = {
    back: lang === "en" ? "Back to Technical Notes" : "Teknik Bilgiler’e dön",
    readingTime: lang === "en" ? "min read" : "dk okuma",
    note: lang === "en" ? "Technical note" : "Teknik not",
    fontLabel: lang === "en" ? "Text size" : "Yazı boyutu",
    cta: lang === "en" ? "Discuss this scope" : "Bu kapsamı konuşun",
    permalink: lang === "en" ? "Copy permanent link" : "Kalıcı bağlantıyı kopyala",
    shareWhatsapp: lang === "en" ? "Share on WhatsApp" : "WhatsApp'ta paylaş",
    shareCopy: lang === "en" ? "Copy link" : "Linki kopyala",
    shareCopied: lang === "en" ? "Copied!" : "Kopyalandı!",
  };

  return (
    <div className="corporate-page knowledge-post-page">
      <ReadingProgress />
      <article className="knowledge-post">
        <Link href={toPath("/teknik-bilgiler")} className="text-link text-link--dark"><ArrowLeft size={16} /> {t.back}</Link>
        <header className="knowledge-post__header">
          <p className="eyebrow">{article.category}</p>
          <h1>{article.title}</h1>
          <p className="knowledge-post__excerpt">{article.excerpt}</p>
          <div className="knowledge-post__meta">
            <span>{article.publishedAt ? new Date(article.publishedAt).toLocaleDateString(lang === "en" ? "en-US" : "tr-TR", { dateStyle: "long", timeZone: "Europe/Istanbul" }) : t.note}</span>
            <span>·</span>
            <span><Clock size={12} aria-hidden="true" /> {readingMinutes} {t.readingTime}</span>
          </div>
        </header>

        {article.coverImage && <ResponsiveImage className="knowledge-post__cover" src={article.coverImage} alt="" sizes="(max-width: 900px) 100vw, 900px" width={1600} height={900} loading="eager" fetchPriority="high" />}

        <div className="knowledge-post__toolbar">
          <FontSizeControl size={fontSize} onChange={changeFontSize} label={t.fontLabel} />
        </div>

        <div className={`knowledge-post__body knowledge-post__body--${fontSize}`} dangerouslySetInnerHTML={{ __html: bodyHtml }} />

        {(() => {
          const relatedServiceSlug = CATEGORY_TO_SERVICE_SLUG[data.category];
          if (!relatedServiceSlug) return null;
          return (
            <div className="knowledge-post__related-service">
              <p>{lang === "en" ? "Looking for hands-on support with this?" : "Bu konuda saha desteğine mi ihtiyacınız var?"}</p>
              <Link href={toPath(`/hizmetler/${relatedServiceSlug}`)} className="text-link text-link--dark">
                {lang === "en" ? "See the related service" : "İlgili hizmeti inceleyin"} <ArrowUpRight size={14} />
              </Link>
            </div>
          );
        })()}

        <ShareButtons
          url={`${SITE_URL}${toPath(`/teknik-bilgiler/${article.slug}`)}`}
          title={article.title}
          whatsappLabel={t.shareWhatsapp}
          copyLabel={t.shareCopy}
          copiedLabel={t.shareCopied}
        />

        <footer className="knowledge-post__footer">
          <Link href={`${toPath("/iletisim")}?kategori=${encodeURIComponent(article.category)}`} className="button button--gold">{t.cta} <ArrowUpRight size={16} /></Link>
          <a href={toPath(`/teknik-bilgiler/${article.slug}`)} className="text-link text-link--dark">{t.permalink}</a>
        </footer>
      </article>
    </div>
  );
}
