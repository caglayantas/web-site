/**
 * Links each service page to the technical-note category that covers it, in
 * both directions. The only place this relation is defined.
 */
export const SERVICE_SLUG_TO_CATEGORY: Record<string, string> = {
  "tekne-tamiri": "Kompozit çözümler",
  "marin-elektrik": "Marin elektrik",
  "marin-elektronigi": "Marin elektroniği",
  "isitma-sogutma": "Isıtma-soğutma",
  "mekanik-tesisat": "Mekanik tesisat",
  "motor-tahrik-dumen": "Motor, tahrik ve dümen",
  "yelken-arma": "Yelken ve arma donanım",
  "guverte-ekipmanlari": "Güverte ekipmanları",
  "uretim-danismanligi": "Üretim danışmanlığı",
  "tekneye-ozel-cozumler": "Tekneye özel çözümler",
};

export const CATEGORY_TO_SERVICE_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(SERVICE_SLUG_TO_CATEGORY).map(([slug, category]) => [category, slug])
);
