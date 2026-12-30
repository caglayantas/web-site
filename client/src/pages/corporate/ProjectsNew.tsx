import React, { useEffect, useRef, useState } from "react";
import { getPublishedProjects, localizeProject, type ProjectRow } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";
import { useInitialData } from "@/lib/initialData";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import ResponsiveImage from "@/components/ResponsiveImage";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Image as ImageIcon, X } from "lucide-react";

import { usePageData, usePageMetadata, PageFrame, CorporateHero } from "./pageShared";

type Project = {
  id: number | string;
  slug: string;
  label: string;
  title: string;
  detail: string;
  scope: string;
  systems: string;
  results: string;
  before: string;
  after: string;
  gallery: string[];
  photoFit: "cover" | "contain";
  videoUrl: string;
};


const toProject = (project: ProjectRow): Project => ({
  id: project.id,
  slug: project.slug ?? `project-${project.id}`,
  label: project.label ?? "",
  title: project.title ?? "",
  detail: project.detail ?? "",
  scope: project.scope ?? "",
  systems: project.systems ?? "",
  results: project.results ?? "",
  before: project.beforeImage ?? "",
  after: project.afterImage ?? "",
  gallery: project.galleryImages,
  photoFit: project.photoFit,
  videoUrl: project.videoUrl,
});

function ProjectLightbox({
  projects,
  activeIndex,
  onClose,
  onChange,
}: {
  projects: Project[];
  activeIndex: number;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const { lang } = useLanguage();
  const project = projects[activeIndex];

  const [imageIndex, setImageIndex] =
    useState(0);

  useEffect(() => {
    setImageIndex(0);
  }, [activeIndex]);

  useEffect(() => {
    const onKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowRight") {
        setImageIndex(
          (current) => (current + 1) % (2 + project.gallery.length)
        );
      }

      if (event.key === "ArrowLeft") {
        setImageIndex(
          (current) =>
            (current - 1 + 2 + project.gallery.length) % (2 + project.gallery.length)
        );
      }
    };

    document.body.style.overflow =
      "hidden";

    window.addEventListener(
      "keydown",
      onKeyDown
    );

    return () => {
      document.body.style.overflow =
        "";

      window.removeEventListener(
        "keydown",
        onKeyDown
      );
    };
  }, [onClose, project.gallery.length]);

  const images = [project.before, project.after, ...project.gallery];
  const image = images[imageIndex];
  const captionFor = (index: number) =>
    index === 0
      ? (lang === "en" ? "Before · current condition" : "Önce · mevcut durum")
      : index === 1
      ? (lang === "en" ? "After · work completed" : "Sonra · yapılan iş")
      : (lang === "en" ? `Additional photo ${index - 1}` : `Ek fotoğraf ${index - 1}`);

  return (
    <div
      className="project-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} ${lang === "en" ? "image gallery" : "görsel galerisi"}`}
      onClick={onClose}
    >
      <div
        className="project-lightbox__panel"
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        <div className="project-lightbox__top">
          <span>{project.label}</span>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === "en" ? "Close gallery" : "Galeriyi kapat"}
          >
            <X size={22} />
          </button>
        </div>

        <div className="project-lightbox__image-wrap">
          <button
            type="button"
            className="project-lightbox__nav project-lightbox__nav--left"
            onClick={() =>
              setImageIndex(
                (current) =>
                  (current - 1 + images.length) % images.length
              )
            }
            aria-label={lang === "en" ? "Previous image" : "Önceki görsel"}
          >
            <ArrowLeft size={22} />
          </button>

          <img
            src={image}
            alt={`${project.title} — ${captionFor(imageIndex)}`}
          />

          <button
            type="button"
            className="project-lightbox__nav project-lightbox__nav--right"
            onClick={() =>
              setImageIndex(
                (current) =>
                  (current + 1) % images.length
              )
            }
            aria-label={lang === "en" ? "Next image" : "Sonraki görsel"}
          >
            <ArrowRight size={22} />
          </button>
        </div>

        <div className="project-lightbox__caption">
          <div>
            <strong>
              {project.title}
            </strong>

            <span>
              {captionFor(imageIndex)}
              {images.length > 2 ? ` · ${imageIndex + 1}/${images.length}` : ""}
            </span>
          </div>

          <div className="project-lightbox__project-switcher">
            {projects.map(
              (item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={
                    index === activeIndex
                      ? "is-active"
                      : ""
                  }
                  onClick={() =>
                    onChange(index)
                  }
                  aria-label={lang === "en" ? `Open ${item.title} gallery` : `${item.title} galerisini aç`}
                >
                  {index + 1}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   PROJECTS
========================================================= */


export default function ProjectsNew() {
  const { lang, toPath } = useLanguage();
  usePageMetadata(
    "/projeler",
    "Projeler | Perla Marine Saha Bakım ve Refit Çalışmaları",
    "Perla Marine’in tekne ve yat bakım, refit, elektrik, mekanik ve tahrik sistemleri saha çalışmalarını inceleyin.",
    "Projects | Perla Marine Field Maintenance & Refit Work",
    "Explore Perla Marine's field work on boat and yacht maintenance, refit, electrical, mechanical, and propulsion systems."
  );

  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const initialProjects = useInitialData("projects");
  const [projects, setProjects] = useState<ProjectRow[]>(initialProjects ?? []);
  const [loading, setLoading] = useState(!initialProjects);

  useEffect(() => {
    let mounted = true;
    getPublishedProjects()
      .then((rows) => { if (mounted) setProjects(rows); })
      .catch((error) => console.error("[Projects] Failed:", error))
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  const displayProjects = projects.map((project) => toProject(localizeProject(project, lang)));

  return (
    <PageFrame>
      <CorporateHero data={usePageData().projects} />

      <section className="corporate-section">
        {loading &&
          projects.length === 0 && (
            <p>{lang === "en" ? "Loading projects..." : "Projeler yükleniyor..."}</p>
          )}

        <div className="project-detail-grid">
          {displayProjects.map(
            (project, index) => (
              <article
                id={project.slug}
                className="project-detail-card"
                key={project.id}
              >
                <div className="project-comparison project-comparison--slider">
                  <BeforeAfterSlider
                    before={
                      project.before
                    }
                    after={
                      project.after
                    }
                    beforeAlt={`${project.title} ${lang === "en" ? "before · current condition" : "önce · mevcut durum"}`}
                    afterAlt={`${project.title} ${lang === "en" ? "after · work completed" : "sonra · yapılan iş"}`}
                    label={project.title}
                    fit={project.photoFit}
                  />

                  <button
                    type="button"
                    className="project-comparison__lightbox-link"
                    onClick={() =>
                      setActiveIndex(
                        index
                      )
                    }
                    aria-label={lang === "en" ? `Enlarge ${project.title} images` : `${project.title} görsellerini büyüt`}
                  >
                    {lang === "en" ? "Enlarge images" : "Görselleri büyüt"}
                    <ChevronRight
                      size={13}
                    />
                  </button>

                  {project.gallery.length > 0 && (
                    <div className="project-comparison__thumb-strip">
                      {project.gallery.slice(0, 3).map((url: string, photoIndex: number) => (
                        <button
                          type="button"
                          key={url}
                          className="project-comparison__thumb"
                          onClick={() =>
                            setActiveIndex(
                              index
                            )
                          }
                          aria-label={lang === "en" ? `Enlarge photo ${photoIndex + 1} for ${project.title}` : `${project.title} için ${photoIndex + 1}. ek fotoğrafı büyüt`}
                        >
                          <ResponsiveImage src={url} alt="" sizes="160px" />
                        </button>
                      ))}
                      <button
                        type="button"
                        className="project-comparison__thumb-all"
                        onClick={() =>
                          setActiveIndex(
                            index
                          )
                        }
                        aria-label={lang === "en" ? `View all photos for ${project.title}` : `${project.title} için tüm fotoğrafları görüntüle`}
                      >
                        <ImageIcon size={13} />
                        {lang === "en" ? "All photos" : "Tüm fotoğraflar"}
                      </button>
                    </div>
                  )}
                </div>

                <div className="project-detail-card__copy">
                  <span>
                    {project.label}
                  </span>

                  <h2>
                    <a href={toPath(`/projeler/${project.slug}`)}>{project.title}</a>
                  </h2>

                  <p>
                    {project.detail}
                  </p>

                  <div className="project-detail-card__facts">
                    <div>
                      <strong>
                        {lang === "en" ? "Scope" : "Kapsam"}
                      </strong>

                      <p>
                        {project.scope}
                      </p>
                    </div>

                    <div>
                      <strong>
                        {lang === "en" ? "Systems Used" : "Kullanılan sistemler"}
                      </strong>

                      <p>
                        {project.systems}
                      </p>
                    </div>

                    {/* Skip a "result" that only repeats the scope text. */}
                    {project.results && project.results !== project.scope && (
                      <div>
                        <strong>{lang === "en" ? "Maintenance Result" : "Bakım sonucu"}</strong>
                        <p>{project.results}</p>
                      </div>
                    )}
                  </div>

                  <a href={`${toPath("/iletisim")}?kategori=${encodeURIComponent(project.label)}`}>
                    <strong>
                      {lang === "en" ? "Discuss this scope" : "Bu kapsamı konuşun"}
                      <ArrowUpRight
                        size={15}
                      />
                    </strong>
                  </a>
                </div>
              </article>
            )
          )}
        </div>
      </section>

      {activeIndex !== null && (
        <ProjectLightbox
          projects={displayProjects}
          activeIndex={
            activeIndex
          }
          onClose={() =>
            setActiveIndex(null)
          }
          onChange={
            setActiveIndex
          }
        />
      )}
    </PageFrame>
  );
}

