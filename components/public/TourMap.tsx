"use client";

// components/public/TourMap.tsx

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type * as LeafletTypes from "leaflet";
import { formatStopDuration } from "@/lib/translations";

export interface MapStopItem {
  id: string;
  order: number;
  latitude: number;
  longitude: number;
  durationMinutes: number | null;
  formattedEntryFee: string | null;
  imageUrl: string | null;
  imageUrls: string[];
  name: string;
  shortDescription: string;
  details: string;
}

interface TourMapProps {
  stops: MapStopItem[];
  stopPrefix: string;
  selectedStopId: string | null;
  onSelectStop: (stopId: string) => void;
}

function createCarouselElement(images: string[], altText: string): HTMLElement {
  const wrapper = document.createElement("div");
  // ALTERAÇÃO (01/01/2027): altura controlada por .linstour-popup-carousel (260px desktop, responsiva no mobile)
  wrapper.className = "linstour-popup-carousel";
  wrapper.style.cssText =
    "position:relative;width:100%;border-radius:10px;overflow:hidden;margin-bottom:10px;background:var(--background);";

  const img = document.createElement("img");
  img.src = images[0];
  img.alt = altText;
  // Corte mais natural: ancora o enquadramento acima do centro (torres/céu)
  img.style.cssText =
    "width:100%;height:100%;object-fit:cover;object-position:center 32%;display:block;transition:opacity 0.2s;";
  wrapper.appendChild(img);

  if (images.length <= 1) {
    return wrapper;
  }

  let currentIndex = 0;

  const counter = document.createElement("span");
  counter.textContent = `1 / ${images.length}`;
  counter.style.cssText =
    "position:absolute;top:6px;left:6px;padding:2px 6px;border-radius:9999px;background:rgba(0,0,0,0.65);color:#fff;font-size:10px;font-weight:600;";
  wrapper.appendChild(counter);

  const dotsContainer = document.createElement("div");
  dotsContainer.style.cssText =
    "position:absolute;bottom:6px;left:50%;transform:translateX(-50%);display:flex;gap:4px;padding:3px 6px;border-radius:9999px;background:rgba(0,0,0,0.55);";

  const dots: HTMLSpanElement[] = images.map((_, idx) => {
    const dot = document.createElement("span");
    dot.style.cssText = `width:5px;height:5px;border-radius:9999px;background:${
      idx === 0 ? "#fcd34d" : "rgba(255,255,255,0.45)"
    };`;
    dotsContainer.appendChild(dot);
    return dot;
  });
  wrapper.appendChild(dotsContainer);

  function updateSlide(nextIdx: number): void {
    currentIndex = (nextIdx + images.length) % images.length;
    img.src = images[currentIndex];
    counter.textContent = `${currentIndex + 1} / ${images.length}`;
    dots.forEach((dot, idx) => {
      dot.style.background =
        idx === currentIndex ? "#fcd34d" : "rgba(255,255,255,0.45)";
    });
  }

  const btnBaseStyle =
    "position:absolute;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:9999px;border:1px solid rgba(255,255,255,0.28);background:rgba(9,9,11,0.75);color:#fff;font-size:16px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;";

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.textContent = "‹";
  prevBtn.setAttribute("aria-label", "Previous photo");
  prevBtn.style.cssText = `${btnBaseStyle}left:6px;`;
  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    updateSlide(currentIndex - 1);
  });

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.textContent = "›";
  nextBtn.setAttribute("aria-label", "Next photo");
  nextBtn.style.cssText = `${btnBaseStyle}right:6px;`;
  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    updateSlide(currentIndex + 1);
  });

  wrapper.appendChild(prevBtn);
  wrapper.appendChild(nextBtn);

  return wrapper;
}

function buildPopupElement(stop: MapStopItem, stopPrefix: string): HTMLElement {
  const root = document.createElement("div");
  // Popup mais largo para a foto respirar: 340px/74vw -> 440px/86vw
  root.style.cssText =
    "width:min(440px, 86vw);font-family:sans-serif;";

  const images =
    stop.imageUrls.length > 0
      ? stop.imageUrls
      : stop.imageUrl
        ? [stop.imageUrl]
        : [];

  if (images.length > 0) {
    root.appendChild(createCarouselElement(images, stop.name));
  }

  const metaRow = document.createElement("div");
  metaRow.style.cssText =
    "font-size:10px;letter-spacing:0.12em;text-transform:uppercase;color:var(--accent);margin-bottom:4px;display:flex;align-items:center;flex-wrap:wrap;gap:6px;";

  const orderSpan = document.createElement("span");
  orderSpan.textContent = `${stopPrefix} ${stop.order}`;
  metaRow.appendChild(orderSpan);

  const durationText = formatStopDuration(stop.durationMinutes);
  if (durationText) {
    const durBadge = document.createElement("span");
    durBadge.textContent = `⏱ ${durationText}`;
    durBadge.style.cssText =
      "display:inline-block;padding:1px 6px;border-radius:9999px;background:var(--accent-soft-bg);color:var(--accent);font-weight:600;";
    metaRow.appendChild(durBadge);
  }
  root.appendChild(metaRow);

  const titleEl = document.createElement("div");
  titleEl.textContent = stop.name;
  titleEl.style.cssText =
    "font-size:16px;font-weight:600;color:var(--foreground);margin-bottom:5px;line-height:1.3;";
  root.appendChild(titleEl);

  if (stop.shortDescription) {
    const descEl = document.createElement("div");
    descEl.textContent = stop.shortDescription;
    descEl.style.cssText =
      "font-size:13px;line-height:1.45;color:var(--muted-foreground);";
    root.appendChild(descEl);
  }

  if (stop.formattedEntryFee) {
    const feeEl = document.createElement("div");
    feeEl.textContent = `🎟 ${stop.formattedEntryFee}`;
    feeEl.style.cssText =
      "margin-top:8px;display:inline-block;padding:3px 10px;border-radius:9999px;background:var(--success-soft-bg);color:var(--success);font-size:12px;font-weight:600;";
    root.appendChild(feeEl);
  }

  return root;
}

export function TourMap({
  stops,
  stopPrefix,
  selectedStopId,
  onSelectStop,
}: TourMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletTypes.Map | null>(null);
  const markersRef = useRef<Map<string, LeafletTypes.Marker>>(new Map());

  useEffect(() => {
    const container = containerRef.current;
    if (!container || stops.length === 0) return;

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;
    const currentMarkers = markersRef.current;

    void import("leaflet").then((L) => {
      if (cancelled || !containerRef.current) return;

      const firstStop = stops[0];
      const map = L.map(containerRef.current, {
        center: [firstStop.latitude, firstStop.longitude],
        zoom: 9,
        zoomControl: false,
      });

      L.control.zoom({ position: "bottomleft" }).addTo(map);

      const cartoKey = process.env.NEXT_PUBLIC_CARTO_API_KEY;
      const keySuffix = cartoKey ? `?key=${cartoKey}` : "";

      L.tileLayer(
        `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png${keySuffix}`,
        {
          subdomains: ["a", "b", "c", "d"],
          maxZoom: 19,
          attribution: "&copy; OpenStreetMap &copy; CARTO",
        },
      ).addTo(map);

      const latLngs: [number, number][] = stops.map((s) => [
        s.latitude,
        s.longitude,
      ]);

      if (latLngs.length > 1) {
        L.polyline(latLngs, {
          color: "#f59e0b",
          weight: 3,
          dashArray: "6 6",
          opacity: 0.9,
        }).addTo(map);
      }

      for (const stop of stops) {
        const icon = L.divIcon({
          className: "linstour-marker-wrapper",
          html: `<div style="display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:9999px;border:2px solid #09090b;background:#fcd34d;color:#09090b;font-size:12px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,0.45);cursor:pointer;">${stop.order}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16],
        });

        const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
        const marker = L.marker([stop.latitude, stop.longitude], { icon })
          .addTo(map)
          .bindPopup(buildPopupElement(stop, stopPrefix), {
            className: "linstour-popup",
            // Limites do popup acompanhando a foto maior: 380/260 -> 480/300
            maxWidth: 480,
            minWidth: 300,
            // ALTERAÇÃO (QA popup mapa 01/01/2027): folga maior no topo desktop para não ficar atrás da barra flutuante
            autoPanPaddingTopLeft: isDesktop ? [24, 96] : [16, 12],
            autoPanPaddingBottomRight: isDesktop ? [24, 24] : [16, 12],
          });

        marker.on("click", () => {
          onSelectStop(stop.id);
        });

        currentMarkers.set(stop.id, marker);
      }

      if (latLngs.length > 1) {
        map.fitBounds(L.latLngBounds(latLngs), {
          paddingTopLeft: [60, 100],
          paddingBottomRight: [60, 60],
          maxZoom: 13,
        });
      }

      mapRef.current = map;

      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
        const desktopNow = window.matchMedia("(min-width: 1024px)").matches;
        for (const m of currentMarkers.values()) {
          const popup = m.getPopup();
          if (popup) {
            popup.options.autoPanPaddingTopLeft = desktopNow
              ? [24, 96]
              : [16, 12];
            popup.options.autoPanPaddingBottomRight = desktopNow
              ? [24, 24]
              : [16, 12];
          }
        }
      });
      resizeObserver.observe(containerRef.current);
    });

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      currentMarkers.clear();
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [stops, stopPrefix, onSelectStop]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedStopId) return;

    const target = stops.find((s) => s.id === selectedStopId);
    const marker = markersRef.current.get(selectedStopId);
    if (!target || !marker) return;

    for (const [id, m] of markersRef.current.entries()) {
      m.setZIndexOffset(id === selectedStopId ? 1000 : 0);
    }

    // ALTERAÇÃO (QA popup mapa 01/01/2027): desloca o centro do mapa para cima
    // para que o marcador fique mais baixo e o popup alto não fique atrás da barra
    // flutuante (desktop) nem cortado fora do mapa (mobile).
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const targetZoom = Math.max(map.getZoom(), 13);
    const verticalOffset = isDesktop ? 180 : 150;
    const targetPoint = map.project(
      [target.latitude, target.longitude],
      targetZoom,
    );
    const offsetLatLng = map.unproject(
      [targetPoint.x, targetPoint.y - verticalOffset],
      targetZoom,
    );

    map.flyTo(offsetLatLng, targetZoom, {
      duration: 0.6,
    });
    if (!marker.isPopupOpen()) {
      marker.openPopup();
    }
  }, [selectedStopId, stops]);

  return (
    <div className="relative h-full w-full min-h-[260px] bg-background">
      <div ref={containerRef} className="absolute inset-0 z-0" />
    </div>
  );
}
