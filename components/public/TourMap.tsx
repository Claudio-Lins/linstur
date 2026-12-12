"use client";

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

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildPopupHtml(stop: MapStopItem, stopPrefix: string): string {
  const imgBlock = stop.imageUrl
    ? `<img src="${escapeHtml(stop.imageUrl)}" alt="${escapeHtml(stop.name)}" style="width:100%;height:110px;object-fit:cover;border-radius:8px;margin-bottom:8px;" />`
    : "";

  const durationText = formatStopDuration(stop.durationMinutes);
  const durationBadge = durationText
    ? `<span style="display:inline-block;margin-left:6px;padding:1px 6px;border-radius:9999px;background:rgba(252,211,77,0.16);color:#fcd34d;font-weight:600;">⏱ ${escapeHtml(durationText)}</span>`
    : "";

  const entryFeeBadge = stop.formattedEntryFee
    ? `<div style="margin-top:6px;display:inline-block;padding:2px 8px;border-radius:9999px;background:rgba(16,185,129,0.16);color:#6ee7b7;font-size:11px;font-weight:600;">🎟 ${escapeHtml(stop.formattedEntryFee)}</div>`
    : "";

  return `
    <div style="min-width:210px;max-width:250px;font-family:sans-serif;">
      ${imgBlock}
      <div style="font-size:10px;letter-spacing:0.12em;text-transform:uppercase;color:#fcd34d;margin-bottom:4px;display:flex;align-items:center;flex-wrap:wrap;">
        <span>${escapeHtml(stopPrefix)} ${stop.order}</span>
        ${durationBadge}
      </div>
      <div style="font-size:14px;font-weight:600;color:#ffffff;margin-bottom:4px;">
        ${escapeHtml(stop.name)}
      </div>
      ${
        stop.shortDescription
          ? `<div style="font-size:12px;line-height:1.4;color:#d4d4d8;">${escapeHtml(stop.shortDescription)}</div>`
          : ""
      }
      ${entryFeeBadge}
    </div>
  `;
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

        const marker = L.marker([stop.latitude, stop.longitude], { icon })
          .addTo(map)
          .bindPopup(buildPopupHtml(stop, stopPrefix), {
            className: "linstour-popup",
            maxWidth: 270,
          });

        marker.on("click", () => {
          onSelectStop(stop.id);
        });

        currentMarkers.set(stop.id, marker);
      }

      if (latLngs.length > 1) {
        map.fitBounds(L.latLngBounds(latLngs), {
          padding: [70, 70],
          maxZoom: 12,
        });
      }

      mapRef.current = map;

      resizeObserver = new ResizeObserver(() => {
        map.invalidateSize();
      });
      resizeObserver.observe(containerRef.current);

      // Abre o tooltip da primeira paragem ao inicializar o mapa
      const initialMarker = currentMarkers.get(stops[0].id);
      if (initialMarker) {
        initialMarker.openPopup();
      }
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

    map.flyTo([target.latitude, target.longitude], 11, {
      duration: 0.8,
    });
    marker.openPopup();
  }, [selectedStopId, stops]);

  return (
    <div className="relative h-full w-full min-h-[260px] bg-zinc-900">
      <div ref={containerRef} className="absolute inset-0 z-0" />
    </div>
  );
}
