import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarClock, ClipboardCheck, FileText, MapPin, Phone, ShieldCheck, Wrench } from "lucide-react";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import ResponsiveImage from "@/components/ResponsiveImage";
import ServiceFAQ from "@/components/ServiceFAQ";
import {
  getPublishedKnowledgePosts, getPublishedPartners, getPublishedProjects, getPublishedServices,
  localizeKnowledge, localizePartner, localizeProject, localizeService,
  type KnowledgePostRow, type PartnerRow, type ProjectRow, type ServiceRow,
} from "@/lib/content";
import { CONTACT } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";
import { useInitialData } from "@/lib/initialData";
import { updateHreflangTags } from "@/lib/seo";

const SITE_URL = "https://perlamarine.com";

/** Services shown large on the home page, in this order. The rest are listed below them. */
const FOCUS_SERVICES = ["marin-elektrik", "tekne-tamiri", "motor-tahrik-dumen"];
/** Project whose photo opens the page; falls back to the newest one. */
const HERO_PROJECT = "oceanis-enerji-sistemi-yenileme";

const contentTr = {
  heroEyebrow: "İzmir merkezli · Ege, Akdeniz ve Marmara marinaları",
  heroTitle: "Tekne elektriği, kompozit onarım ve motor-tahrik servisi.",
  heroLede: "Lityum akü ve enerji sistemi kurulumu, fiber gövde onarımı, şaft ve dümen bakımı. Teknenizin bulunduğu marinaya geliyoruz.",
  whatsapp: "WhatsApp’tan yazın",
  heroCaption: "Projeyi inceleyin",
  worksEyebrow: "Son işler",
  worksTitle: "Önce ve sonra",
  worksIntro: "Çizgiyi sağa sola çekin; aynı teknede işe başlarken ve bitirirken çektiğimiz fotoğrafları görün.",
  worksLink: "Tüm projeler",
  worksCta: "Yapılan işi okuyun",
  worksEmpty: "Henüz yayınlanmış proje bulunmuyor.",
  before: "önce",
  after: "sonra",
  servicesEyebrow: "Hizmetler",
  servicesTitle: "Öne çıkan üç alan",
  servicesCta: "Kapsamı görün",
  otherServices: "Diğer hizmetler",
  processEyebrow: "Nasıl çalışıyoruz?",
  processSteps: [
    { title: "Keşif", body: "Teknenin mevcut durumunu ve ihtiyaçlarını yerinde dinliyoruz.", icon: MapPin },
    { title: "Teknik değerlendirme", body: "Sorunun kaynağını ve uygulanabilir çözüm seçeneklerini belirliyoruz.", icon: ClipboardCheck },
    { title: "Planlama", body: "İş kapsamını, malzemeyi ve uygulama sırasını netleştiriyoruz.", icon: CalendarClock },
    { title: "Uygulama", body: "İşi teknenizin bulunduğu yerde yapıyoruz.", icon: Wrench },
    { title: "Test ve teslim", body: "Sistemi kontrol ediyor, çalışır şekilde teslim ediyoruz.", icon: ShieldCheck },
  ],
  partnersEyebrow: "Markalarımız",
  partnersTitle: "Çalıştığımız markalar",
  logoAlt: "logosu",
  knowledgeEyebrow: "Teknik Bilgiler",
  knowledgeTitle: "Bakım rehberleri",
  knowledgeLink: "Tüm yazılar",
  knowledgeEmpty: "Henüz yayınlanmış teknik bilgi bulunmuyor.",
  contactTitle: "Teknenizin sorununu anlatın",
  contactBody: "Birkaç fotoğraf ve teknenizin bulunduğu marinayı yazın; sonraki adımı birlikte netleştirelim.",
  contactForm: "Formu doldurun",
};

const contentEn: typeof contentTr = {
  heroEyebrow: "Based in İzmir · Aegean, Mediterranean and Marmara marinas",
  heroTitle: "Marine electrical, composite repair and propulsion service.",
  heroLede: "Lithium battery and power system installation, fiberglass hull repair, shaft and steering maintenance. We come to the marina where your boat is.",
  whatsapp: "Message us on WhatsApp",
  heroCaption: "See the project",
  worksEyebrow: "Recent work",
  worksTitle: "Before and after",
  worksIntro: "Drag the line to compare photos taken on the same boat when we started and when we finished.",
  worksLink: "All projects",
  worksCta: "Read what we did",
  worksEmpty: "No published projects yet.",
  before: "before",
  after: "after",
  servicesEyebrow: "Services",
  servicesTitle: "Three main areas",
  servicesCta: "See the scope",
  otherServices: "Other services",
  processEyebrow: "How we work",
  processSteps: [
    { title: "Visit", body: "We listen to the boat's current condition and needs on site.", icon: MapPin },
    { title: "Technical assessment", body: "We identify the source of the problem and the workable options.", icon: ClipboardCheck },
    { title: "Planning", body: "We settle the scope of work, the materials and the order of work.", icon: CalendarClock },
    { title: "Work", body: "We carry out the job where your boat is.", icon: Wrench },
    { title: "Test and handover", body: "We check the system and hand it over in working order.", icon: ShieldCheck },
  ],
  partnersEyebrow: "Our brands",
  partnersTitle: "Brands we work with",
  logoAlt: "logo",
  knowledgeEyebrow: "Technical Notes",
  knowledgeTitle: "Maintenance guides",
  knowledgeLink: "All articles",
  knowledgeEmpty: "No published technical notes yet.",
  contactTitle: "Tell us what is wrong with your boat",
  contactBody: "Send a few photos and the marina where your boat is; let's work out the next step together.",
  contactForm: "Fill in the form",
};

const firstSentence = (text: string) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;

export default function Home() {
  const { lang, toPath } = useLanguage();
  const t = lang === "en" ? contentEn : contentTr;

  useEffect(() => {
    const title = lang === "en"
      ? "Perla Marine | Boat & Yacht Maintenance and Repair"
      : "Perla Marine | Tekne ve Yat Bakım-Onarım";
    const description = lang === "en"
      ? "Marine electrical, lithium battery systems, composite repair and propulsion service. Based in İzmir, working at marinas on the Aegean, Mediterranean and Marmara coasts."
      : "Tekne elektriği, lityum akü sistemleri, kompozit onarım ve motor-tahrik servisi. İzmir merkezli; Ege, Akdeniz ve Marmara marinalarında yerinde hizmet.";
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `${SITE_URL}${toPath("/")}`);
    updateHreflangTags("/");
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", `${SITE_URL}${toPath("/")}`);
  }, [lang]);

  const [posts, setPosts] = useState<KnowledgePostRow[] | null>(useInitialData("posts") ?? null);
  const [projects, setProjects] = useState<ProjectRow[] | null>(useInitialData("projects") ?? null);
  const [services, setServices] = useState<ServiceRow[] | null>(useInitialData("services") ?? null);
  const [partners, setPartners] = useState<PartnerRow[]>(useInitialData("partners") ?? []);
  useEffect(() => {
    getPublishedKnowledgePosts().then(setPosts).catch(() => setPosts((current) => current ?? []));
    getPublishedProjects().then(setProjects).catch(() => setProjects((current) => current ?? []));
    getPublishedServices().then(setServices).catch(() => setServices((current) => current ?? []));
    getPublishedPartners().then(setPartners).catch(() => {});
  }, []);

  const allProjects = (projects ?? []).map((project) => localizeProject(project, lang));
  const heroProject = allProjects.find((project) => project.slug === HERO_PROJECT) ?? allProjects[0];
  // The hero already shows one job; the comparison row shows two others.
  const works = allProjects.filter((project) => project !== heroProject).slice(0, 2);
  const allServices = (services ?? []).map((service) => localizeService(service, lang));
  const focusServices = FOCUS_SERVICES.map((slug) => allServices.find((service) => service.slug === slug)).filter((service) => service !== undefined);
  const otherServices = allServices.filter((service) => !focusServices.includes(service));
  const guides = (posts ?? []).slice(0, 3).map((post) => localizeKnowledge(post, lang));
  const brands = partners.map((partner) => localizePartner(partner, lang));

  return (
    <div className="home">
      <section className="home-hero" id="giris">
        <div className="home-hero__inner">
          <div className="home-hero__copy">
            <p className="home-hero__place">{t.heroEyebrow}</p>
            <h1>{t.heroTitle}</h1>
            <p className="home-hero__lede">{t.heroLede}</p>
            <div className="home-hero__actions">
              <a className="button button--gold" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">{t.whatsapp}</a>
              <a className="button button--outline-light" href={CONTACT.phoneUrl}><Phone size={16} aria-hidden="true" /> {CONTACT.phoneDisplay}</a>
            </div>
          </div>
          {heroProject && (
            <a className="home-hero__work" href={toPath(`/projeler/${heroProject.slug}`)}>
              <ResponsiveImage src={heroProject.afterImage} alt={`${heroProject.title} ${t.after}`} sizes="(max-width: 900px) 100vw, 460px" width={1080} height={1350} loading="eager" fetchPriority="high" />
              <span><strong>{heroProject.title}</strong>{t.heroCaption} <ArrowUpRight size={14} aria-hidden="true" /></span>
            </a>
          )}
        </div>
      </section>

      <section id="projeler" className="home-block home-works-block">
        <div className="home-works-block__head">
          <p className="eyebrow">{t.worksEyebrow}</p>
          <h2>{t.worksTitle}</h2>
          <p>{t.worksIntro}</p>
          <a className="text-link text-link--dark" href={toPath("/projeler")}>{t.worksLink} <ArrowUpRight size={16} /></a>
        </div>
        <div className="home-works">
          {projects === null
            ? [0, 1].map((index) => <div className="home-content-skeleton" key={index} aria-hidden="true" />)
            : works.length === 0
              ? <p className="home-content-empty">{t.worksEmpty}</p>
              : works.map((project) => (
                <article className="home-work" key={project.slug}>
                  <BeforeAfterSlider before={project.beforeImage} after={project.afterImage} beforeAlt={`${project.title} ${t.before}`} afterAlt={`${project.title} ${t.after}`} label={project.title} sizes="(max-width: 700px) 100vw, 390px" />
                  <h3><a href={toPath(`/projeler/${project.slug}`)}>{project.title}</a></h3>
                  <p>{firstSentence(project.detail)}</p>
                  <a className="text-link text-link--dark" href={toPath(`/projeler/${project.slug}`)}>{t.worksCta} <ArrowUpRight size={14} /></a>
                </article>
              ))}
        </div>
      </section>

      <section id="hizmetler" className="home-block home-block--tint">
        <div className="home-block__head">
          <div><p className="eyebrow">{t.servicesEyebrow}</p><h2>{t.servicesTitle}</h2></div>
        </div>
        <div className="home-focus">
          {services === null
            ? [0, 1, 2].map((index) => <div className="home-content-skeleton" key={index} aria-hidden="true" />)
            : focusServices.map((service) => (
              <a className="home-focus__item" key={service.slug} href={toPath(`/hizmetler/${service.slug}`)}>
                {service.image && <ResponsiveImage src={service.image} alt="" sizes="(max-width: 900px) 100vw, 390px" width={1600} height={900} />}
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>{service.subtopics.slice(0, 5).map((subtopic) => <li key={subtopic}>{subtopic}</li>)}</ul>
                  <span className="text-link text-link--dark">{t.servicesCta} <ArrowUpRight size={14} /></span>
                </div>
              </a>
            ))}
        </div>
        {otherServices.length > 0 && (
          <div className="home-other">
            <h3>{t.otherServices}</h3>
            <ul>{otherServices.map((service) => <li key={service.slug}><a href={toPath(`/hizmetler/${service.slug}`)}>{service.title}</a></li>)}</ul>
          </div>
        )}
      </section>

      <section className="home-block" aria-labelledby="home-process-title">
        <div className="home-block__head"><h2 id="home-process-title">{t.processEyebrow}</h2></div>
        <ol className="home-process">
          {t.processSteps.map(({ title, body, icon: Icon }) => <li key={title}><Icon size={22} strokeWidth={1.4} aria-hidden="true" /><h3>{title}</h3><p>{body}</p></li>)}
        </ol>
      </section>

      {/* A single logo reads as an unfinished section; wait for a second brand. */}
      {brands.length > 1 && (
        <section className="section partners-band">
          <div className="section-heading"><div><p className="eyebrow">{t.partnersEyebrow}</p><h2>{t.partnersTitle}</h2></div></div>
          <div className="partners-band__grid">
            {brands.map((partner) => {
              const card = (
                <>
                  {partner.logo && <img className="partners-band__logo" src={partner.logo} alt={`${partner.name} ${t.logoAlt}`} width={220} height={110} loading="lazy" decoding="async" />}
                  <div className="partners-band__copy"><h3>{partner.name}</h3>{/[a-zçğıöşü0-9]/i.test(partner.relationship) && <p>{partner.relationship}</p>}</div>
                </>
              );
              return partner.website
                ? <a className="partners-band__card" key={partner.id} href={partner.website} target="_blank" rel="noopener noreferrer">{card}</a>
                : <div className="partners-band__card" key={partner.id}>{card}</div>;
            })}
          </div>
        </section>
      )}

      <section id="teknik-bilgiler" className="home-block home-block--tint">
        <div className="home-block__head">
          <div><p className="eyebrow">{t.knowledgeEyebrow}</p><h2>{t.knowledgeTitle}</h2></div>
          <a className="text-link text-link--dark" href={toPath("/teknik-bilgiler")}>{t.knowledgeLink} <ArrowUpRight size={16} /></a>
        </div>
        <div className="journal-grid">
          {posts === null
            ? [0, 1, 2].map((index) => <div className="home-content-skeleton home-content-skeleton--journal" key={index} aria-hidden="true" />)
            : guides.length === 0
              ? <p className="home-content-empty">{t.knowledgeEmpty}</p>
              : guides.map((guide) => (
                <a key={guide.slug} href={toPath(`/teknik-bilgiler/${guide.slug}`)} className="journal-card">
                  {guide.coverImage && <ResponsiveImage className="journal-card__cover" src={guide.coverImage} alt="" sizes="(max-width: 900px) 100vw, 390px" width={1600} height={900} />}
                  <div className="journal-card__body"><span>{guide.category}</span><h3>{guide.title}</h3><p>{guide.excerpt}</p><FileText size={19} aria-hidden="true" /></div>
                </a>
              ))}
        </div>
      </section>

      <ServiceFAQ compact />

      <section id="iletisim" className="home-contact" aria-labelledby="home-contact-title">
        <div>
          <h2 id="home-contact-title">{t.contactTitle}</h2>
          <p>{t.contactBody}</p>
        </div>
        <div className="home-contact__actions">
          <a className="button button--gold" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">{t.whatsapp}</a>
          <a className="button button--outline-light" href={CONTACT.phoneUrl}><Phone size={16} aria-hidden="true" /> {CONTACT.phoneDisplay}</a>
          <a className="text-link text-link--light" href={toPath("/iletisim")}>{t.contactForm} <ArrowUpRight size={14} /></a>
        </div>
      </section>
    </div>
  );
}
