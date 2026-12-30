import { useLocation } from "wouter";
import type { ClientReferenceRow, FaqRow, KnowledgePostRow, PartnerRow, ProjectRow, RegionRow, ServiceRow } from "@/lib/content";

/**
 * Content that was already baked into the page's HTML at build time
 * (scripts/prerender.mjs). Components use it as their first state, so the
 * very first render — on the server and in the browser — shows the real
 * content instead of a "Yükleniyor…" placeholder. Each component still
 * re-fetches from Supabase afterwards, so edits made in the admin panel show
 * up without waiting for a new deployment.
 */
export type InitialData = {
  /** Path the data belongs to; it is ignored on every other page. */
  path: string;
  services?: ServiceRow[];
  service?: ServiceRow;
  projects?: ProjectRow[];
  project?: ProjectRow;
  posts?: KnowledgePostRow[];
  post?: KnowledgePostRow;
  faqs?: FaqRow[];
  partners?: PartnerRow[];
  references?: ClientReferenceRow[];
  regions?: RegionRow[];
};

export const INITIAL_DATA_ELEMENT_ID = "perla-data";

function readFromDocument(): InitialData | undefined {
  if (typeof document === "undefined") return undefined;
  const element = document.getElementById(INITIAL_DATA_ELEMENT_ID);
  if (!element?.textContent) return undefined;
  try {
    return JSON.parse(element.textContent) as InitialData;
  } catch {
    return undefined;
  }
}

let initialData: InitialData | undefined = readFromDocument();

/** Used by the build-time renderer only. */
export function setInitialData(data: InitialData | undefined) {
  initialData = data;
}

const normalizePath = (path: string) => path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";

export function useInitialData<K extends Exclude<keyof InitialData, "path">>(key: K): InitialData[K] {
  const [location] = useLocation();
  if (!initialData || normalizePath(initialData.path) !== normalizePath(location)) return undefined;
  return initialData[key];
}
