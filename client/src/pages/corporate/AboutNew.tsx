import { useEffect, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";
import { CONTACT } from "@/lib/contact";
import { getPublishedClientReferences, getPublishedProjects, localizeClientReference, localizeProject, type ClientReferenceRow, type ProjectRow } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";
import { useInitialData } from "@/lib/initialData";
import { usePageData, usePageMetadata, PageFrame, CorporateHero } from "./pageShared";

const contentTr = {
  whatEyebrow: "Ne yapıyoruz",
  whatTitle: "Tekne bakımı, onarımı ve yenilemesi",
  whatBody: [
    "Perla Marine, İzmir merkezli bir tekne bakım ve onarım servisidir. Marin elektrik ve lityum akü sistemleri, kompozit gövde onarımı ile motor, tahrik ve dümen işleri yapıyoruz.",
    "Ege, Akdeniz ve Marmara kıyılarındaki marinalara planlı saha ziyaretleriyle geliyoruz. Talebinizi ilettiğinizde, işin kapsamına göre tarihi birlikte belirliyoruz.",
  ],
  experienceEyebrow: "Deneyim",
  experienceTitle: "Üretim hattından gelen bilgi",
  experienceIntro: "Teknelerin nasıl onarıldığını, nasıl üretildiklerinden biliyoruz.",
  experience: [
    { title: "2019’dan beri tekne üretimi", body: "Kompozit tekne ve yelkenli katamaran üretiminde üretim sorumluluğu ve yöneticiliği." },
    { title: "Kompozit", body: "Vakum infüzyon, elle yatırma, kalıp hazırlığı ve yapısal parça üretimi." },
    { title: "Donanım", body: "Teknelerde elektrik, su tesisatı ve hidrolik sistemlerin montajı." },
  ],
  promiseEyebrow: "Çalışma biçimi",
  promiseTitle: "İşe başlamadan önce bilmeniz gerekenler",
  promises: [
    { title: "Kapsam baştan netleşir", body: "Yapılacak işi, önceliği ve kapsam dışında kalanı işe başlamadan netleştiririz." },
    { title: "Görmeden söz vermeyiz", body: "Tekneyi incelemeden kesin sonuç veya süre söylemeyiz; önce inceleme, sonra plan." },
    { title: "Yapılan iş paylaşılır", body: "Teslimde ne yapıldığını ve sıradaki bakım adımını açıkça anlatırız." },
  ],
  workEyebrow: "Yapılan iş",
  referencesEyebrow: "Referanslar",
  referencesLink: "Referanslarımız",
  consultingEyebrow: "Üretici firmalar için",
  consultingTitle: "Üretim ve servis danışmanlığı",
  consultingBody: "Tekne ve yat üreticilerine servis erişimi, sistem yerleşimi, saha kontrolü, teknik dokümantasyon ve uygulama koordinasyonu konularında destek veriyoruz.",
  consultingCta: "Konuyu anlatın",
  consultingCategory: "Üretim danışmanlığı",
};

const contentEn: typeof contentTr = {
  whatEyebrow: "What we do",
  whatTitle: "Boat maintenance, repair and refit",
  whatBody: [
    "Perla Marine is a boat maintenance and repair service based in İzmir, Türkiye. We work on marine electrical and lithium battery systems, composite hull repair, and engine, propulsion and steering jobs.",
    "We come to marinas on the Aegean, Mediterranean and Marmara coasts through planned site visits. Once you send your request, we set the date together based on the scope.",
  ],
  experienceEyebrow: "Experience",
  experienceTitle: "Knowledge from the production line",
  experienceIntro: "We know how boats are repaired because we know how they are built.",
  experience: [
    { title: "In boat building since 2019", body: "Production supervision and management in composite boat and sailing catamaran building." },
    { title: "Composite", body: "Vacuum infusion, hand lay-up, mould preparation and structural part production." },
    { title: "Outfitting", body: "Installation of electrical, plumbing and hydraulic systems on board." },
  ],
  promiseEyebrow: "How we work",
  promiseTitle: "What to know before we start",
  promises: [
    { title: "The scope is agreed first", body: "We settle the work, the priority and what is not included before starting." },
    { title: "No promises before we look", body: "We do not quote a definite result or duration before inspecting the boat." },
    { title: "You know what was done", body: "At handover we explain the work carried out and the next maintenance step." },
  ],
  workEyebrow: "Our work",
  referencesEyebrow: "References",
  referencesLink: "Our references",
  consultingEyebrow: "For boat builders",
  consultingTitle: "Production and service consulting",
  consultingBody: "We support boat and yacht builders on service access, system layout, on-site inspection, technical documentation and coordination of the work.",
  consultingCta: "Tell us about it",
  consultingCategory: "Üretim danışmanlığı",
};

export default function AboutNew() {
  const { lang, toPath } = useLanguage();
  const c = lang === "en" ? contentEn : contentTr;
  usePageMetadata(
    "/hakkimizda",
    "Hakkımızda | Perla Marine Tekne Bakım ve Servis",
    "Perla Marine, İzmir merkezli tekne bakım ve onarım servisidir. Kompozit tekne üretiminden gelen deneyimle elektrik, gövde ve tahrik işleri yapar.",
    "About Us | Perla Marine Boat Maintenance & Service",
    "Perla Marine is a boat maintenance and repair service based in İzmir, working on electrical, hull and propulsion jobs with experience from composite boat building."
  );

  const [projects, setProjects] = useState<ProjectRow[]>(useInitialData("projects") ?? []);
  const [references, setReferences] = useState<ClientReferenceRow[]>(useInitialData("references") ?? []);
  useEffect(() => {
    getPublishedProjects().then(setProjects).catch(() => {});
    getPublishedClientReferences().then(setReferences).catch(() => {});
  }, []);
  const project = projects[0] ? localizeProject(projects[0], lang) : null;
  const visibleReferences = references.map((reference) => localizeClientReference(reference, lang)).filter((reference) => reference.logo || reference.showCompanyName);

  return (
    <PageFrame>
      <CorporateHero data={usePageData().about} />

      <section className="home-block">
        <div className="about-two">
          <div>
            <p className="eyebrow">{c.whatEyebrow}</p>
            <h2>{c.whatTitle}</h2>
            {c.whatBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="text-link text-link--dark" href={toPath("/hizmetler")}>{lang === "en" ? "All services" : "Tüm hizmetler"} <ArrowUpRight size={14} /></a>
          </div>
          {project && (
            <a className="about-work" href={toPath(`/projeler/${project.slug}`)}>
              <ResponsiveImage src={project.afterImage} alt={project.title} sizes="(max-width: 760px) 100vw, 460px" width={920} height={690} />
              <span><small>{c.workEyebrow}</small>{project.title}</span>
            </a>
          )}
        </div>
      </section>

      <section className="home-block home-block--navy">
        <div className="home-block__head">
          <div><p className="eyebrow eyebrow--light">{c.experienceEyebrow}</p><h2>{c.experienceTitle}</h2></div>
          <p>{c.experienceIntro}</p>
        </div>
        <div className="about-facts">
          {c.experience.map((item) => <div key={item.title}><h3>{item.title}</h3><p>{item.body}</p></div>)}
        </div>
      </section>

      <section className="home-block">
        <div className="home-block__head"><div><p className="eyebrow">{c.promiseEyebrow}</p><h2>{c.promiseTitle}</h2></div></div>
        <div className="about-facts about-facts--light">
          {c.promises.map((item) => <div key={item.title}><h3>{item.title}</h3><p>{item.body}</p></div>)}
        </div>
      </section>

      {visibleReferences.length > 0 && (
        <section className="home-block home-block--tint">
          <div className="home-block__head">
            <h2>{c.referencesEyebrow}</h2>
            <a className="text-link text-link--dark" href={toPath("/referanslarimiz")}>{c.referencesLink} <ArrowUpRight size={14} /></a>
          </div>
          <ul className="about-references-list">
            {visibleReferences.map((reference) => (
              <li key={reference.id}>
                {reference.logo ? <img src={reference.logo} alt={reference.companyName} loading="lazy" decoding="async" /> : <strong>{reference.companyName}</strong>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="home-contact">
        <div>
          <p className="eyebrow eyebrow--light">{c.consultingEyebrow}</p>
          <h2>{c.consultingTitle}</h2>
          <p>{c.consultingBody}</p>
        </div>
        <div className="home-contact__actions">
          <a className="button button--gold" href={`${toPath("/iletisim")}?kategori=${encodeURIComponent(c.consultingCategory)}`}>{c.consultingCta} <ArrowUpRight size={16} /></a>
          <a className="button button--outline-light" href={CONTACT.phoneUrl}><Phone size={16} aria-hidden="true" /> {CONTACT.phoneDisplay}</a>
        </div>
      </section>
    </PageFrame>
  );
}
