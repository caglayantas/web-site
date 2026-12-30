import React, { useEffect } from "react";
import { useLanguage } from "@/lib/i18n";
import { updateHreflangTags } from "@/lib/seo";
import PageHero from "@/components/PageHero";

const SITE_URL = "https://perlamarine.com";

type PageData = { eyebrow: string; title: string; lead: string };

const pageDataTr: Record<string, PageData> = {
  about: {
    eyebrow: "Hakkımızda",
    title: "İzmir merkezli tekne bakım ve onarım servisi",
    lead: "Kompozit tekne üretiminden gelen deneyimle elektrik, gövde ve tahrik işleri yapıyoruz.",
  },
  services: {
    eyebrow: "Hizmetler",
    title: "Tekne bakım, onarım ve yenileme hizmetleri",
    lead: "Elektrikten gövde onarımına, dümenden iklimlendirmeye kadar. Kapsamını görmek için bir hizmet seçin.",
  },
  projects: {
    eyebrow: "Projeler",
    title: "Teknelerde yaptığımız işler",
    lead: "Her işte sorunu, yapılanı ve kullanılan sistemi yazıyoruz. Fotoğraflar işin kendisinden.",
  },
  knowledge: {
    eyebrow: "Teknik bilgiler",
    title: "Tekne bakım rehberleri",
    lead: "Akü, motor, dümen, gövde ve su sistemleri için kontrol listeleri ve arıza işaretleri.",
  },
  contact: {
    eyebrow: "Bize ulaşın",
    title: "Teknenizin sorununu anlatın",
    lead: "Birkaç fotoğraf ve teknenizin bulunduğu marinayı yazın; sonraki adımı birlikte netleştirelim.",
  },
};

const pageDataEn: Record<string, PageData> = {
  about: {
    eyebrow: "About us",
    title: "Boat maintenance and repair service based in İzmir",
    lead: "We work on electrical, hull and propulsion jobs with experience from composite boat building.",
  },
  services: {
    eyebrow: "Services",
    title: "Boat maintenance, repair and refit services",
    lead: "From electrical systems to hull repair, steering and climate control. Pick a service to see its scope.",
  },
  projects: {
    eyebrow: "Projects",
    title: "Work we have done on boats",
    lead: "For each job we describe the problem, the work and the systems used. The photos are from the job itself.",
  },
  knowledge: {
    eyebrow: "Technical notes",
    title: "Boat maintenance guides",
    lead: "Checklists and warning signs for batteries, engines, steering, hulls and water systems.",
  },
  contact: {
    eyebrow: "Contact us",
    title: "Tell us what is wrong with your boat",
    lead: "Send a few photos and the marina where your boat is; let's work out the next step together.",
  },
};

function usePageData(): Record<string, PageData> {
  const { lang } = useLanguage();
  return lang === "en" ? pageDataEn : pageDataTr;
}

function CorporateHero({ data }: { data: PageData; compact?: boolean }) {
  return <PageHero eyebrow={data.eyebrow} title={data.title} intro={data.lead} />;
}

/* =========================================================
   PAGE FRAME
========================================================= */


function PageFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="corporate-page">
      {children}
    </div>
  );
}

/* =========================================================
   SEO
========================================================= */


function usePageMetadata(
  path: string,
  title: string,
  description: string,
  titleEn?: string,
  descriptionEn?: string
) {
  const { lang, toPath } = useLanguage();
  useEffect(() => {
    const activeTitle = lang === "en" && titleEn ? titleEn : title;
    const activeDescription = lang === "en" && descriptionEn ? descriptionEn : description;
    document.title = activeTitle;

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        activeDescription
      );

    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute(
        "href",
        `${SITE_URL}${toPath(path)}`
      );

    updateHreflangTags(path);

    document
      .querySelector(
        'meta[property="og:title"]'
      )
      ?.setAttribute(
        "content",
        activeTitle
      );

    document
      .querySelector(
        'meta[property="og:description"]'
      )
      ?.setAttribute(
        "content",
        activeDescription
      );

    document
      .querySelector(
        'meta[property="og:url"]'
      )
      ?.setAttribute(
        "content",
        `${SITE_URL}${toPath(path)}`
      );

    return () => {
      document.title =
        lang === "en" ? "Perla Marine | Boat & Yacht Maintenance and Repair" : "Perla Marine | Tekne ve Yat Bakım-Onarım";
    };
  }, [
    path,
    title,
    description,
    titleEn,
    descriptionEn,
    lang,
  ]);
}

export { SITE_URL, usePageData, usePageMetadata, PageFrame, CorporateHero, type PageData };
