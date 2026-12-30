import React, { useEffect, useState } from "react";
import { getPublishedKnowledgePosts, localizeKnowledge, type KnowledgePostRow } from "@/lib/content";
import { useLanguage } from "@/lib/i18n";
import { useInitialData } from "@/lib/initialData";
import { ArrowUpRight } from "lucide-react";
import ResponsiveImage from "@/components/ResponsiveImage";

import { usePageData, usePageMetadata, PageFrame, CorporateHero } from "./pageShared";

export default function KnowledgeNew() {
  const { lang, toPath } = useLanguage();
  usePageMetadata(
    "/teknik-bilgiler",
    "Teknik Bilgiler | Perla Marine Bakım ve Servis Rehberleri",
    "Tekne sahipleri ve üretici ekipleri için marin elektrik, motor-tahrik ve mekanik tesisat bakım rehberlerini okuyun.",
    "Technical Notes | Perla Marine Maintenance & Service Guides",
    "Read maintenance guides on marine electrical, propulsion, and mechanical systems for boat owners and manufacturer teams."
  );

  const initialPosts = useInitialData("posts");
  const [posts, setPosts] = useState<KnowledgePostRow[]>(initialPosts ?? []);
  const [loading, setLoading] = useState(!initialPosts);

  useEffect(() => {
    let mounted = true;
    getPublishedKnowledgePosts()
      .then((rows) => { if (mounted) setPosts(rows); })
      .catch((error) => console.error("[Knowledge] Failed:", error))
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  const displayPosts = posts.map((post) => localizeKnowledge(post, lang));

  return (
    <PageFrame>
      <CorporateHero
        data={usePageData().knowledge}
      />

      <section className="corporate-section">
        {loading &&
          posts.length === 0 && (
            <p>
              {lang === "en" ? "Loading technical notes..." : "Teknik bilgiler yükleniyor..."}
            </p>
          )}

        <div className="knowledge-grid">
          {displayPosts.map((post) => (
            <article
              className="knowledge-card"
              id={post.slug}
              key={post.id}
            >
              {post.coverImage && (
                <ResponsiveImage className="knowledge-card__cover" src={post.coverImage} alt="" sizes="(max-width: 680px) 100vw, 390px" width={1600} height={900} />
              )}

              <span>
                {post.category}
              </span>

              <h2>
                <a href={toPath(`/teknik-bilgiler/${post.slug}`)}>{post.title}</a>
              </h2>

              <p>
                {post.excerpt}
              </p>

              <div className="knowledge-card__actions">
                <a
                  href={toPath(`/teknik-bilgiler/${post.slug}`)}
                  className="text-link text-link--dark"
                >
                  {lang === "en" ? "Read article" : "Yazıyı aç"}
                  <ArrowUpRight
                    size={15}
                  />
                </a>

                {post.publishedAt && (
                  <small>
                    {new Date(
                      post.publishedAt
                    ).toLocaleDateString(
                      lang === "en" ? "en-US" : "tr-TR",
                      { timeZone: "Europe/Istanbul" }
                    )}
                  </small>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

