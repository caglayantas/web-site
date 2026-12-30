import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export type MapMarina = { name: string; lat?: number; lng?: number };

export default function RegionsMap({ ariaLabel, marinas }: { ariaLabel: string; marinas: MapMarina[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Rebuild the map only when the marina list really changes, not on every
  // render that happens to pass a new array with the same content.
  const marinaKey = JSON.stringify(marinas);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let removeMap: (() => void) | undefined;

    // Leaflet touches `window` as soon as it loads, so it can only be imported
    // in the browser; loading it here also keeps it out of the first download.
    import("leaflet").then(({ default: L }) => {
      if (cancelled) return;
      const map = L.map(container, { scrollWheelZoom: false, minZoom: 5 }).setView([37.9, 29.2], 6);
      removeMap = () => map.remove();
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
      }).addTo(map);

      const icon = L.divIcon({ className: "regions-map__marker-wrap", html: `<span class="regions-map__marker"></span>`, iconSize: [16, 16], iconAnchor: [8, 8], popupAnchor: [0, -8] });
      const points: [number, number][] = [];
      (JSON.parse(marinaKey) as MapMarina[]).forEach((marina) => {
        if (marina.lat === undefined || marina.lng === undefined) return;
        const label = document.createElement("strong");
        label.textContent = marina.name;
        L.marker([marina.lat, marina.lng], { icon, title: marina.name, alt: marina.name }).addTo(map).bindPopup(label);
        points.push([marina.lat, marina.lng]);
      });
      if (points.length > 0) map.fitBounds(points, { padding: [30, 30], maxZoom: 9 });
    });

    return () => { cancelled = true; removeMap?.(); };
  }, [marinaKey]);

  return <div className="regions-map" ref={containerRef} role="region" aria-label={ariaLabel} />;
}
