/**
 * Technical drawings made for this site (client/public/cizimler), named after
 * the slug of the service or technical note they belong to. Their source is in
 * tools/cizimler. To add one: put the .webp and .jpg there and list the slug
 * below.
 *
 * They stand in whenever a page has no picture of its own. The generated
 * pictures that were uploaded in August 2026 count as "no picture": as soon
 * as a real photo is uploaded in the admin panel, that photo is shown instead.
 */
const RETIRED_UPLOADS = new Set([
  "1788051958687-tm98j0.webp",
  "1788052043661-kmlan1.webp",
  "1788052163848-ip4am1.webp",
  "1788052300994-24a6hp.webp",
  "1788052422575-2aczue.webp",
  "1788053303313-6tlzw9.webp",
  "1788053757953-yuhg1b.webp",
  "1788054059336-6vwx2i.webp",
  "1788054174623-up1pgd.webp",
  "1788054582078-8e3krf.webp",
  "1788094076571-113l6h.webp",
  "1788095078625-3afisx.webp",
  "1788095206499-194r9i.webp",
  "1788095299326-jpvikm.webp",
  "1788095525112-416whv.webp",
  "1788095654473-7d62ln.webp",
  "1788095736280-64gprw.webp",
  "1788095818975-y9i7kk.webp",
  "1788095892387-3w27jr.webp",
  "1788095978060-9o8b8d.webp",
  "1788293290178-eidmyn.webp",
  "1788710469650-1kqwgg.webp",
  "1788711211141-wefjbm.webp",
]);

const DRAWN_SERVICES = new Set(["marin-elektrik", "tekne-tamiri", "motor-tahrik-dumen"]);

const DRAWN_NOTES = new Set(["tekne-motoru-asiri-isinma-nedenleri", "tekne-alim-oncesi-ekspertiz", "tekne-bakimi-ne-zaman-yapilmali"]);

function resolve(drawn: Set<string>, folder: string, slug: string, uploaded: string | null): string | null {
  const fileName = uploaded?.split("/").pop() ?? "";
  if (uploaded && !RETIRED_UPLOADS.has(fileName)) return uploaded;
  return drawn.has(slug) ? `/cizimler/${folder}/${slug}.webp` : null;
}

export const serviceImage = (slug: string, uploaded: string | null) => resolve(DRAWN_SERVICES, "hizmet", slug, uploaded);
export const noteImage = (slug: string, uploaded: string | null) => resolve(DRAWN_NOTES, "yazi", slug, uploaded);

/**
 * Projects whose "before" upload is byte-for-byte the "after" photo. Until a
 * real "before" photo is uploaded they are shown as a single picture.
 */
const SAME_AS_AFTER = new Set(["1788029146674-6ic8ww.jpg"]);

export const projectBeforeImage = (before: string, after: string) => (SAME_AS_AFTER.has(before?.split("/").pop() ?? "") ? after : before);

/** Drops decoration that ended up in some titles: a leading emoji, a trailing "| Perla Marine". */
export const cleanTitle = (title: string) => (title ?? "").replace(/^[^\wÇĞİÖŞÜçğıöşü("“‘']+/, "").replace(/\s*\|\s*Perla Marine\s*$/i, "").trim();
