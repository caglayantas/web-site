// Answers /hizmetler/<slug>, /projeler/<slug> and /teknik-bilgiler/<slug> (and
// their /en versions) when no prebuilt page exists for that address:
//
//   - published after the last deployment -> 200, with its own title, summary
//     and canonical address; the browser then renders the full page
//   - deleted, unpublished or mistyped    -> 404
//
// Prebuilt pages never reach this function: Vercel serves files first.
const SUPABASE_URL = process.env.VITE_SUPABASE_URL?.trim() || "https://zroktbqjiyutdikwxbzk.supabase.co";
const SUPABASE_KEY = process.env.VITE_SUPABASE_ANON_KEY?.trim() || "sb_publishable_7gwgIzWZ3n1w04RRCM7q9g_P-oFGkSO";
const SITE_URL = (process.env.PUBLIC_SITE_URL?.trim() || "https://perlamarine.com").replace(/\/+$/, "");

const SECTIONS = {
  hizmetler: { table: "services", select: "slug,title,title_en,description,description_en", title: ["title"], summary: ["description"] },
  projeler: { table: "projects", select: "slug,title,title_en,detail,detail_en", title: ["title"], summary: ["detail"] },
  "teknik-bilgiler": { table: "knowledge_posts", select: "slug,title,title_en,excerpt,excerpt_en,seo_title,seo_title_en,seo_description,seo_description_en", title: ["seo_title", "title"], summary: ["seo_description", "excerpt"] },
};

const escapeHtml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function pick(row, fields, lang) {
  const names = lang === "en" ? [...fields.map((field) => `${field}_en`), ...fields] : fields;
  return names.map((name) => row[name]?.trim?.()).find(Boolean) ?? "";
}

async function fetchFile(req, file) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  // The cookie lets this work on password-protected preview deployments too.
  const response = await fetch(`https://${host}/${file}`, { headers: req.headers.cookie ? { cookie: req.headers.cookie } : {} });
  if (!response.ok && response.status !== 404) throw new Error(`${file}: HTTP ${response.status}`);
  return response.text();
}

export default async function handler(req, res) {
  const { section, slug, lang } = req.query;
  const config = SECTIONS[section];
  res.setHeader("Content-Type", "text/html; charset=utf-8");

  try {
    let row = null;
    if (config && /^[a-z0-9-]{1,200}$/.test(slug ?? "")) {
      const url = `${SUPABASE_URL}/rest/v1/${config.table}?select=${config.select}&status=eq.published&slug=eq.${slug}&limit=1`;
      const response = await fetch(url, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
      if (!response.ok) throw new Error(`Supabase: HTTP ${response.status}`);
      row = (await response.json())[0] ?? null;
    }

    if (!row) {
      res.setHeader("Cache-Control", "public, max-age=0, s-maxage=60");
      return res.status(404).send(await fetchFile(req, "404.html"));
    }

    const isEnglish = lang === "en";
    const name = pick(row, config.title, isEnglish ? "en" : "tr");
    const title = name.toLowerCase().includes("perla marine") ? name : `${name} | Perla Marine`;
    const summary = pick(row, config.summary, isEnglish ? "en" : "tr");
    const trPath = `/${section}/${row.slug}`;
    const canonical = `${SITE_URL}${isEnglish ? "/en" : ""}${trPath}`;
    const set = (html, pattern, value) => html.replace(pattern, (_match, start, end) => `${start}${escapeHtml(value)}${end}`);

    let html = await fetchFile(req, "_shell.html");
    html = html.replace(/<html lang="[^"]*">/, `<html lang="${isEnglish ? "en" : "tr"}">`);
    html = set(html, /(<title>).*?(<\/title>)/s, title);
    html = set(html, /(<meta name="description" content=")[^"]*(")/, summary);
    html = set(html, /(<meta name="robots" content=")[^"]*(")/, "index, follow, max-image-preview:large");
    html = set(html, /(<meta property="og:title" content=")[^"]*(")/, title);
    html = set(html, /(<meta property="og:description" content=")[^"]*(")/, summary);
    html = set(html, /(<meta property="og:url" content=")[^"]*(")/, canonical);
    html = html.replace("</head>", () => `<link rel="canonical" href="${canonical}" /><link rel="alternate" hreflang="tr" href="${SITE_URL}${trPath}" /><link rel="alternate" hreflang="en" href="${SITE_URL}/en${trPath}" /><link rel="alternate" hreflang="x-default" href="${SITE_URL}${trPath}" /></head>`);
    html = html.replace('<div id="root"></div>', () => `<div id="root"><main class="corporate-page"><h1>${escapeHtml(name)}</h1><p>${escapeHtml(summary)}</p></main></div>`);
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=60, stale-while-revalidate=600");
    return res.status(200).send(html);
  } catch (error) {
    // A temporary failure must not look like "page deleted" to search engines.
    console.error("[page]", section, slug, error);
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Retry-After", "120");
    return res.status(503).send("<!doctype html><meta charset=\"utf-8\"><title>Perla Marine</title><p>Sayfa şu anda açılamıyor. Lütfen birazdan yeniden deneyin.</p>");
  }
}
