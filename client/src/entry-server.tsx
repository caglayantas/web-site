/**
 * Build-time renderer. scripts/prerender.mjs calls render() once per page and
 * writes the result into that page's static HTML, so search engines and
 * visitors receive the finished page with the first response.
 */
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { localizeProject, mapClientReference, mapFaq, mapKnowledge, mapPartner, mapProject, mapRegion, mapService } from "@/lib/content";
import { setInitialData, type InitialData } from "@/lib/initialData";
import { getKnowledgeMeta } from "@/lib/markdown";
import { cleanTitle, shareImage } from "@/lib/artwork";
import { SERVICE_SLUG_TO_CATEGORY } from "@/lib/serviceCategories";
import { DEFAULT_IMAGE, knowledgeSchemas, projectSchemas, serviceSchemas } from "@/lib/schema";

export const mappers = {
  services: mapService,
  projects: mapProject,
  posts: mapKnowledge,
  faqs: mapFaq,
  partners: mapPartner,
  references: mapClientReference,
  regions: mapRegion,
};

export { cleanTitle, localizeProject, shareImage, SERVICE_SLUG_TO_CATEGORY, DEFAULT_IMAGE, getKnowledgeMeta, knowledgeSchemas, projectSchemas, serviceSchemas };

export function render(path: string, data: InitialData): Promise<string> {
  setInitialData(data);
  return new Promise((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _encoding, callback) { html += chunk.toString(); callback(); },
      final(callback) { resolve(html); callback(); },
    });
    const stream = renderToPipeableStream(<Router ssrPath={path}><App /></Router>, {
      // Never split large sections out of place: the HTML must read top to
      // bottom even for a crawler that runs no JavaScript.
      progressiveChunkSize: Number.POSITIVE_INFINITY,
      onAllReady() { stream.pipe(sink); },
      onError(error) { reject(error instanceof Error ? error : new Error(String(error))); },
    });
  });
}
