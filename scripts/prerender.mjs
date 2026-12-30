// Writes the finished HTML of every public page into dist/public, so search
// engines, link previews and visitors get the real content in the first
// response instead of an empty shell that only fills in after JavaScript runs.
//
// Order (see "build" in package.json):
//   1. vite build                       -> browser bundle + index.html template
//   2. vite build --ssr entry-server    -> dist/server/entry-server.js
//   3. this script                      -> dist/public/<route>/index.html
//
// Also writes:
//   - 404.html     served by Vercel, with status 404, for unknown addresses
//   - _shell.html  empty page used by the admin panel and by api/page.js for
//                  content published after the last deployment
//
// If the content cannot be read from Supabase the build FAILS on purpose: the
// previous deployment then simply stays online, instead of going live with
// missing pages.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { STATIC_PAGES } from "./page-meta.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist", "public");
const SERVER_ENTRY = path.join(ROOT, "dist", "server", "entry-server.js");
const SUPABASE_URL = process.env.VITE_SUPABASE_URL?.trim() || "https://zroktbqjiyutdikwxbzk.supabase.co";
const SUPABASE_KEY = process.env.VITE_SUPABASE_ANON_KEY?.trim() || "sb_publishable_7gwgIzWZ3n1w04RRCM7q9g_P-oFGkSO";
const SITE_URL = (process.env.PUBLIC_SITE_URL?.trim() || "https://perlamarine.com").replace(/\/+$/, "");

const { render, mappers, getKnowledgeMeta, serviceSchemas, projectSchemas, knowledgeSchemas, DEFAULT_IMAGE, SERVICE_SLUG_TO_CATEGORY, cleanTitle } = await import(pathToFileURL(SERVER_ENTRY).href);
const template = readFileSync(path.join(DIST, "index.html"), "utf-8");

const TABLES = {
  services: "services",
  projects: "projects",
  posts: "knowledge_posts",
  faqs: "faq",
  partners: "partners",
  references: "client_references",
  regions: "regions",
};

async function fetchPublished(table) {
  const url = `${SUPABASE_URL}/rest/v1/${table}?select=*&status=eq.published&order=sort_order.asc`;
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      lastError = error;
      await new Promise((done) => setTimeout(done, attempt * 1500));
    }
  }
  throw new Error(`[prerender] "${table}" could not be read from Supabase: ${lastError?.message}`);
}

const content = {};
for (const [key, table] of Object.entries(TABLES)) {
  content[key] = (await fetchPublished(table)).map(mappers[key]);
}
for (const key of ["services", "projects", "posts"]) {
  if (content[key].length === 0) throw new Error(`[prerender] no published "${key}" found — refusing to build a site without them`);
}

// Lists only need a post's title, summary and picture; leave the long texts out.
const postSummaries = content.posts.map((post) => ({ ...post, body: "", bodyEn: "" }));

const escapeHtml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const jsonForHtml = (value) => JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
const absolute = (url) => (url.startsWith("http") ? url : `${SITE_URL}${url}`);
// Several link-preview services do not show WebP; every drawing has a JPEG twin.
const previewImage = (image) => absolute(image?.startsWith("/cizimler/") ? image.replace(/\.webp$/, ".jpg") : image || DEFAULT_IMAGE);
const withBrand = (title) => (title.toLowerCase().includes("perla marine") ? title : `${title} | Perla Marine`);
const localPath = (trPath, lang) => (lang === "en" ? (trPath === "/" ? "/en" : `/en${trPath}`) : trPath);

function setMeta(html, attribute, name, value) {
  const pattern = new RegExp(`<meta ${attribute}="${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}" content="[^"]*" />`);
  if (!pattern.test(html)) throw new Error(`[prerender] <meta ${attribute}="${name}"> is missing from index.html`);
  return html.replace(pattern, () => `<meta ${attribute}="${name}" content="${escapeHtml(value)}" />`);
}

function buildHead({ title, description, trPath, lang, image, imageAlt, schemas = [], type = "website" }) {
  const url = `${SITE_URL}${localPath(trPath, lang)}`;
  let html = template;
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`);
  html = html.replace(/<title>.*?<\/title>/s, () => `<title>${escapeHtml(title)}</title>`);
  html = setMeta(html, "name", "description", description);
  html = setMeta(html, "property", "og:type", type);
  html = setMeta(html, "property", "og:locale", lang === "en" ? "en_US" : "tr_TR");
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:image", previewImage(image));
  html = setMeta(html, "property", "og:image:alt", imageAlt || title);
  html = setMeta(html, "name", "twitter:title", title);
  html = setMeta(html, "name", "twitter:description", description);
  html = setMeta(html, "name", "twitter:image", previewImage(image));
  const alternates = [["tr", trPath], ["en", localPath(trPath, "en")], ["x-default", trPath]]
    .map(([code, target]) => `<link rel="alternate" hreflang="${code}" href="${escapeHtml(SITE_URL + target)}" />`);
  const schemaTags = schemas.map((schema) => `<script type="application/ld+json" data-prerendered-schema>${jsonForHtml(schema)}</script>`);
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, () => [`<link rel="canonical" href="${escapeHtml(url)}" />`, ...alternates, ...schemaTags].join("\n    "));
  return html;
}

function writeRoute(route, html) {
  const directory = path.join(DIST, route);
  mkdirSync(directory, { recursive: true });
  writeFileSync(path.join(directory, "index.html"), html, "utf-8");
}

let written = 0;
async function writePage({ trPath, lang, data, ...head }) {
  const route = localPath(trPath, lang);
  const pageData = { path: route, ...data };
  const body = await render(route, pageData);
  if (/Yükleniyor|yükleniyor…|Loading /.test(body)) throw new Error(`[prerender] ${route} still shows a loading message`);
  const html = buildHead({ trPath, lang, ...head }).replace(
    '<div id="root"></div>',
    () => `<div id="root" data-prerendered>${body}</div>\n    <script type="application/json" id="perla-data">${jsonForHtml(pageData)}</script>`
  );
  if (!html.includes("data-prerendered>")) throw new Error("[prerender] index.html no longer contains an empty #root");
  writeRoute(route, html);
  written += 1;
}

const LANGUAGES = ["tr", "en"];
const dataForStaticPage = {
  "/": { services: content.services, projects: content.projects, posts: postSummaries.slice(0, 3), partners: content.partners, faqs: content.faqs.slice(0, 5) },
  "/hakkimizda": { projects: content.projects.slice(0, 1), references: content.references },
  "/hizmetler": { services: content.services },
  "/projeler": { projects: content.projects },
  "/teknik-bilgiler": { posts: postSummaries },
  "/sss": { faqs: content.faqs },
  "/hizmet-bolgelerimiz": { regions: content.regions },
  "/referanslarimiz": { references: content.references },
};

for (const page of STATIC_PAGES) {
  const trPath = page.path ? `/${page.path}` : "/";
  for (const lang of LANGUAGES) await writePage({ trPath, lang, ...page[lang], data: dataForStaticPage[trPath] ?? {} });
}

for (const service of content.services) {
  const related = postSummaries.filter((post) => post.category === SERVICE_SLUG_TO_CATEGORY[service.slug]);
  for (const lang of LANGUAGES) {
    const title = lang === "en" ? service.titleEn || service.title : service.title;
    await writePage({
      trPath: `/hizmetler/${service.slug}`, lang,
      title: withBrand(title),
      description: lang === "en" ? service.descriptionEn || service.description : service.description,
      image: service.image, imageAlt: title,
      schemas: serviceSchemas(service, lang),
      data: { service, posts: related },
    });
  }
}

for (const project of content.projects) {
  for (const lang of LANGUAGES) {
    const title = cleanTitle(lang === "en" ? project.titleEn || project.title : project.title);
    await writePage({
      trPath: `/projeler/${project.slug}`, lang,
      title: withBrand(title),
      description: lang === "en" ? project.detailEn || project.detail : project.detail,
      image: project.afterImage, imageAlt: title,
      schemas: projectSchemas(project, lang),
      data: { project },
    });
  }
}

for (const post of content.posts) {
  for (const lang of LANGUAGES) {
    const translated = lang === "en" && post.bodyEn.trim();
    const local = lang === "en"
      ? { title: post.titleEn || post.title, excerpt: post.excerptEn || post.excerpt, seoTitle: post.seoTitleEn, seoDescription: post.seoDescriptionEn }
      : post;
    const meta = getKnowledgeMeta(local);
    await writePage({
      trPath: `/teknik-bilgiler/${post.slug}`, lang, type: "article",
      title: withBrand(meta.title), description: meta.description,
      image: post.coverImage, imageAlt: cleanTitle(local.title),
      schemas: knowledgeSchemas(post, lang, post.coverImage || DEFAULT_IMAGE),
      // Only the language being shown; the other one would double the page.
      data: { post: { ...post, body: translated ? "" : post.body, bodyEn: translated ? post.bodyEn : "" } },
    });
  }
}

// Unknown addresses: real page, real 404 status, never indexed.
const notFoundBody = await render("/404", { path: "/404" });
writeFileSync(
  path.join(DIST, "404.html"),
  setMeta(template, "name", "robots", "noindex, follow")
    .replace(/<title>.*?<\/title>/s, "<title>Sayfa bulunamadı | Perla Marine</title>")
    .replace(/\s*<link rel="canonical" href="[^"]*" \/>/, "")
    .replace('<div id="root"></div>', () => `<div id="root" data-not-found>${notFoundBody}</div>`),
  "utf-8"
);

writeFileSync(path.join(DIST, "_shell.html"), setMeta(template, "name", "robots", "noindex, nofollow").replace(/\s*<link rel="canonical" href="[^"]*" \/>/, ""), "utf-8");

const serverDirectory = path.join(ROOT, "dist", "server");
if (existsSync(serverDirectory)) rmSync(serverDirectory, { recursive: true });
console.log(`[prerender] wrote ${written} complete pages, 404.html and _shell.html`);
