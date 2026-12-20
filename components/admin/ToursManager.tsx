"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Edit3, Plus, Trash2, X } from "lucide-react";
import { MediaUploadField } from "@/components/admin/MediaUploadField";
import { MultiMediaUploadField } from "@/components/admin/MultiMediaUploadField";
import { SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/translations";

interface LocaleTourFields {
  title: string;
  subtitle: string;
  description: string;
  highlightsText: string;
}

interface StopDraft {
  order: number;
  latitude: number;
  longitude: number;
  durationMinutes: string;
  entryFeeEur: string;
  imageUrls: string[];
  translations: Record<
    SupportedLocale,
    { name: string; shortDescription: string; details: string }
  >;
}

interface TierDraft {
  order: number;
  maxGuests: number;
  priceEur: number;
  translations: Record<SupportedLocale, { label: string }>;
}

export interface AdminTourItem {
  id: string;
  slug: string;
  isActive: boolean;
  order: number;
  durationHours: number;
  weatherCity: string;
  coverImageUrl: string;
  translations: unknown;
  stops: Array<{
    id: string;
    order: number;
    latitude: number;
    longitude: number;
    durationMinutes: number | null;
    entryFeeEur: string | null;
    imageUrl: string | null;
    imageUrls: string[];
    translations: unknown;
  }>;
  pricingTiers: Array<{
    id: string;
    order: number;
    maxGuests: number;
    priceEur: string;
    translations: unknown;
  }>;
}

interface TourDraft {
  id: string | null;
  slug: string;
  isActive: boolean;
  order: number;
  durationHours: number;
  weatherCity: string;
  coverImageUrl: string;
  translations: Record<SupportedLocale, LocaleTourFields>;
  stops: StopDraft[];
  pricingTiers: TierDraft[];
}

function emptyLocaleTour(): LocaleTourFields {
  return { title: "", subtitle: "", description: "", highlightsText: "" };
}

function emptyDraft(): TourDraft {
  return {
    id: null,
    slug: "",
    isActive: true,
    order: 1,
    durationHours: 8,
    weatherCity: "Lisbon",
    coverImageUrl: "/home/torre-de-belem.jpg",
    translations: {
      pt: emptyLocaleTour(),
      en: emptyLocaleTour(),
      es: emptyLocaleTour(),
    },
    stops: [
      {
        order: 1,
        latitude: 38.7223,
        longitude: -9.1393,
        durationMinutes: "",
        entryFeeEur: "",
        imageUrls: [],
        translations: {
          pt: { name: "Lisboa (Partida)", shortDescription: "", details: "" },
          en: { name: "Lisbon (Departure)", shortDescription: "", details: "" },
          es: { name: "Lisboa (Salida)", shortDescription: "", details: "" },
        },
      },
    ],
    pricingTiers: [
      {
        order: 1,
        maxGuests: 4,
        priceEur: 300,
        translations: {
          pt: { label: "Carro Privado (1 a 4 pessoas)" },
          en: { label: "Private Car (1 to 4 guests)" },
          es: { label: "Coche Privado (1 a 4 personas)" },
        },
      },
    ],
  };
}

function toDraft(tour: AdminTourItem): TourDraft {
  const rawTrans = (tour.translations ?? {}) as Record<
    string,
    { title?: string; subtitle?: string; description?: string; highlights?: string[] }
  >;

  const translations: Record<SupportedLocale, LocaleTourFields> = {
    pt: {
      title: rawTrans.pt?.title ?? "",
      subtitle: rawTrans.pt?.subtitle ?? "",
      description: rawTrans.pt?.description ?? "",
      highlightsText: (rawTrans.pt?.highlights ?? []).join("\n"),
    },
    en: {
      title: rawTrans.en?.title ?? "",
      subtitle: rawTrans.en?.subtitle ?? "",
      description: rawTrans.en?.description ?? "",
      highlightsText: (rawTrans.en?.highlights ?? []).join("\n"),
    },
    es: {
      title: rawTrans.es?.title ?? "",
      subtitle: rawTrans.es?.subtitle ?? "",
      description: rawTrans.es?.description ?? "",
      highlightsText: (rawTrans.es?.highlights ?? []).join("\n"),
    },
  };

  const stops: StopDraft[] = tour.stops.map((s) => {
    const st = (s.translations ?? {}) as Record<
      string,
      { name?: string; shortDescription?: string; details?: string }
    >;
    return {
      order: s.order,
      latitude: s.latitude,
      longitude: s.longitude,
      durationMinutes: s.durationMinutes !== null ? String(s.durationMinutes) : "",
      entryFeeEur: s.entryFeeEur !== null ? String(s.entryFeeEur) : "",
      imageUrls: s.imageUrls.length > 0 ? s.imageUrls : s.imageUrl ? [s.imageUrl] : [],
      translations: {
        pt: {
          name: st.pt?.name ?? "",
          shortDescription: st.pt?.shortDescription ?? "",
          details: st.pt?.details ?? "",
        },
        en: {
          name: st.en?.name ?? "",
          shortDescription: st.en?.shortDescription ?? "",
          details: st.en?.details ?? "",
        },
        es: {
          name: st.es?.name ?? "",
          shortDescription: st.es?.shortDescription ?? "",
          details: st.es?.details ?? "",
        },
      },
    };
  });

  const pricingTiers: TierDraft[] = tour.pricingTiers.map((t) => {
    const tt = (t.translations ?? {}) as Record<string, { label?: string }>;
    return {
      order: t.order,
      maxGuests: t.maxGuests,
      priceEur: Number(t.priceEur),
      translations: {
        pt: { label: tt.pt?.label ?? "" },
        en: { label: tt.en?.label ?? "" },
        es: { label: tt.es?.label ?? "" },
      },
    };
  });

  return {
    id: tour.id,
    slug: tour.slug,
    isActive: tour.isActive,
    order: tour.order,
    durationHours: tour.durationHours,
    weatherCity: tour.weatherCity,
    coverImageUrl: tour.coverImageUrl,
    translations,
    stops,
    pricingTiers,
  };
}

export function ToursManager({ initialTours }: { initialTours: AdminTourItem[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<TourDraft | null>(null);
  const [activeLocale, setActiveLocale] = useState<SupportedLocale>("pt");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError(null);

    const buildTourTrans = (loc: SupportedLocale) => {
      const f = editing.translations[loc];
      if (!f.title.trim() && loc !== "pt") return undefined;
      return {
        title: f.title.trim() || editing.translations.pt.title.trim(),
        subtitle: f.subtitle.trim(),
        description: f.description.trim() || editing.translations.pt.description.trim(),
        highlights: f.highlightsText
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
      };
    };

    const payload = {
      slug: editing.slug,
      isActive: editing.isActive,
      order: editing.order,
      durationHours: editing.durationHours,
      weatherCity: editing.weatherCity,
      coverImageUrl: editing.coverImageUrl,
      translations: {
        pt: buildTourTrans("pt"),
        en: buildTourTrans("en"),
        es: buildTourTrans("es"),
      },
      stops: editing.stops.map((s, idx) => ({
        order: idx + 1,
        latitude: s.latitude,
        longitude: s.longitude,
        durationMinutes:
          s.durationMinutes.trim() !== "" ? Number(s.durationMinutes) : null,
        entryFeeEur:
          s.entryFeeEur.trim() !== "" ? Number(s.entryFeeEur) : null,
        imageUrl: s.imageUrls[0] ?? null,
        imageUrls: s.imageUrls,
        translations: {
          pt: s.translations.pt,
          en: s.translations.en.name ? s.translations.en : undefined,
          es: s.translations.es.name ? s.translations.es : undefined,
        },
      })),
      pricingTiers: editing.pricingTiers.map((t, idx) => ({
        order: idx + 1,
        maxGuests: t.maxGuests,
        priceEur: t.priceEur,
        translations: {
          pt: t.translations.pt,
          en: t.translations.en.label ? t.translations.en : undefined,
          es: t.translations.es.label ? t.translations.es : undefined,
        },
      })),
    };

    try {
      const url = editing.id
        ? `/api/admin/tours/${editing.id}`
        : "/api/admin/tours";
      const method = editing.id ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const resJson = (await response.json()) as { error?: string };
        setError(resJson.error ?? "Erro ao salvar passeio");
        setSaving(false);
        return;
      }

      setEditing(null);
      setSaving(false);
      router.refresh();
    } catch {
      setError("Erro de rede ao salvar passeio");
      setSaving(false);
    }
  }

  async function handleDelete(id: string): Promise<void> {
    if (!window.confirm("Tem certeza que deseja excluir este passeio?")) return;
    await fetch(`/api/admin/tours/${id}`, { method: "DELETE" });
    router.refresh();
  }

  function createEmptyStop(order: number): StopDraft {
    return {
      order,
      latitude: 38.7223,
      longitude: -9.1393,
      durationMinutes: "60",
      entryFeeEur: "",
      imageUrls: [],
      translations: {
        pt: { name: "", shortDescription: "", details: "" },
        en: { name: "", shortDescription: "", details: "" },
        es: { name: "", shortDescription: "", details: "" },
      },
    };
  }

  function moveStop(index: number, direction: -1 | 1): void {
    if (!editing) return;
    const target = index + direction;
    if (target < 0 || target >= editing.stops.length) return;
    const next = [...editing.stops];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setEditing({ ...editing, stops: next });
  }

  function insertStopAfter(index: number): void {
    if (!editing) return;
    const prevStop = editing.stops[index];
    const newStop = createEmptyStop(index + 2);
    if (prevStop) {
      newStop.latitude = prevStop.latitude;
      newStop.longitude = prevStop.longitude;
    }
    const next = [...editing.stops];
    next.splice(index + 1, 0, newStop);
    setEditing({ ...editing, stops: next });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Passeios</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Gerencie roteiros, pontos do mapa, tooltips, preços e traduções.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setEditing(emptyDraft())}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-amber-300 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-200"
        >
          <Plus className="h-4 w-4" />
          <span>Novo Passeio</span>
        </button>
      </div>

      {/* Listagem */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {initialTours.map((tour) => {
          const trans = (tour.translations ?? {}) as {
            pt?: { title?: string; subtitle?: string };
          };
          return (
            <div
              key={tour.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>/{tour.slug}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] ${
                      tour.isActive
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-zinc-700 text-zinc-300"
                    }`}
                  >
                    {tour.isActive ? "Ativo" : "Inativo"}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-semibold text-white">
                  {trans.pt?.title ?? tour.slug}
                </h2>
                <p className="mt-1 text-xs text-zinc-400">
                  {tour.durationHours}h · {tour.stops.length} paragens ·{" "}
                  {tour.pricingTiers.length} faixas
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3">
                <button
                  type="button"
                  onClick={() => setEditing(toDraft(tour))}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white hover:bg-white/15"
                >
                  <Edit3 className="h-3.5 w-3.5 text-amber-300" />
                  <span>Editar</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(tour.id)}
                  className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-300 hover:bg-rose-500/20"
                  aria-label="Excluir passeio"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal / Editor */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-zinc-950 p-6 shadow-2xl space-y-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="text-lg font-semibold text-white">
                {editing.id ? "Editar Passeio" : "Novo Passeio"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Dados Gerais */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs text-zinc-300">Slug (URL)</label>
                <input
                  type="text"
                  required
                  value={editing.slug}
                  onChange={(e) =>
                    setEditing({ ...editing, slug: e.target.value })
                  }
                  placeholder="lisboa-sintras"
                  className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-zinc-300">
                  Duração (horas)
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={editing.durationHours}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      durationHours: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-zinc-300">
                  Cidade Clima (OpenWeather)
                </label>
                <input
                  type="text"
                  required
                  value={editing.weatherCity}
                  onChange={(e) =>
                    setEditing({ ...editing, weatherCity: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
                />
              </div>
              <div className="flex items-end gap-4">
                <div className="flex-1">
                  <label className="mb-1 block text-xs text-zinc-300">Ordem</label>
                  <input
                    type="number"
                    value={editing.order}
                    onChange={(e) =>
                      setEditing({ ...editing, order: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
                  />
                </div>
                <label className="flex items-center gap-2 pb-2 text-xs text-zinc-300">
                  <input
                    type="checkbox"
                    checked={editing.isActive}
                    onChange={(e) =>
                      setEditing({ ...editing, isActive: e.target.checked })
                    }
                  />
                  Ativo
                </label>
              </div>
            </div>

            <MediaUploadField
              label="Imagem de Capa"
              folder="tours"
              value={editing.coverImageUrl}
              onChange={(url) =>
                setEditing({ ...editing, coverImageUrl: url })
              }
            />

            {/* Seletor de idioma para edição */}
            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Conteúdo & Traduções
                </span>
                <div className="flex gap-1">
                  {SUPPORTED_LOCALES.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setActiveLocale(loc)}
                      className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold uppercase ${
                        activeLocale === loc
                          ? "bg-amber-300 text-zinc-950"
                          : "bg-white/10 text-zinc-300"
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Título ({activeLocale.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    required={activeLocale === "pt"}
                    value={editing.translations[activeLocale].title}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        translations: {
                          ...editing.translations,
                          [activeLocale]: {
                            ...editing.translations[activeLocale],
                            title: e.target.value,
                          },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-300">
                    Subtítulo ({activeLocale.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={editing.translations[activeLocale].subtitle}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        translations: {
                          ...editing.translations,
                          [activeLocale]: {
                            ...editing.translations[activeLocale],
                            subtitle: e.target.value,
                          },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-300">
                  Descrição ({activeLocale.toUpperCase()})
                </label>
                <textarea
                  rows={3}
                  required={activeLocale === "pt"}
                  value={editing.translations[activeLocale].description}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      translations: {
                        ...editing.translations,
                        [activeLocale]: {
                          ...editing.translations[activeLocale],
                          description: e.target.value,
                        },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-300">
                  Destaques (1 por linha - {activeLocale.toUpperCase()})
                </label>
                <textarea
                  rows={3}
                  value={editing.translations[activeLocale].highlightsText}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      translations: {
                        ...editing.translations,
                        [activeLocale]: {
                          ...editing.translations[activeLocale],
                          highlightsText: e.target.value,
                        },
                      },
                    })
                  }
                  className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            {/* Pontos do Mapa */}
            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Paragens do Mapa ({activeLocale.toUpperCase()})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      stops: [
                        ...editing.stops,
                        createEmptyStop(editing.stops.length + 1),
                      ],
                    })
                  }
                  className="cursor-pointer rounded-lg border border-white/20 px-2.5 py-1 text-xs text-white hover:bg-white/10"
                >
                  + Adicionar Paragem
                </button>
              </div>

              {editing.stops.map((stop, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-xl border border-white/10 bg-zinc-900/70 p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-amber-300">
                    <span className="font-semibold">Paragem #{idx + 1}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveStop(idx, -1)}
                        title="Mover para cima"
                        className="cursor-pointer rounded border border-white/15 bg-white/5 p-1 text-zinc-200 hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === editing.stops.length - 1}
                        onClick={() => moveStop(idx, 1)}
                        title="Mover para baixo"
                        className="cursor-pointer rounded border border-white/15 bg-white/5 p-1 text-zinc-200 hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => insertStopAfter(idx)}
                        className="cursor-pointer rounded border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-[11px] text-amber-300 hover:bg-amber-300/20"
                      >
                        + Inserir após
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            stops: editing.stops.filter((_, i) => i !== idx),
                          })
                        }
                        className="ml-1 cursor-pointer text-rose-400 hover:underline"
                      >
                        Remover
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-4">
                    <input
                      type="text"
                      required={activeLocale === "pt"}
                      placeholder={`Nome (${activeLocale.toUpperCase()})`}
                      value={stop.translations[activeLocale].name}
                      onChange={(e) => {
                        const next = [...editing.stops];
                        next[idx] = {
                          ...stop,
                          translations: {
                            ...stop.translations,
                            [activeLocale]: {
                              ...stop.translations[activeLocale],
                              name: e.target.value,
                            },
                          },
                        };
                        setEditing({ ...editing, stops: next });
                      }}
                      className="rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="number"
                      step="any"
                      required
                      placeholder="Latitude"
                      value={stop.latitude}
                      onChange={(e) => {
                        const next = [...editing.stops];
                        next[idx] = { ...stop, latitude: Number(e.target.value) };
                        setEditing({ ...editing, stops: next });
                      }}
                      className="rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="number"
                      step="any"
                      required
                      placeholder="Longitude"
                      value={stop.longitude}
                      onChange={(e) => {
                        const next = [...editing.stops];
                        next[idx] = { ...stop, longitude: Number(e.target.value) };
                        setEditing({ ...editing, stops: next });
                      }}
                      className="rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="number"
                      min={0}
                      max={1440}
                      placeholder="Tempo (min)"
                      value={stop.durationMinutes}
                      onChange={(e) => {
                        const next = [...editing.stops];
                        next[idx] = { ...stop, durationMinutes: e.target.value };
                        setEditing({ ...editing, stops: next });
                      }}
                      className="rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="number"
                      min={0}
                      step="0.5"
                      placeholder="Entrada EUR (0 = grátis)"
                      value={stop.entryFeeEur}
                      onChange={(e) => {
                        const next = [...editing.stops];
                        next[idx] = { ...stop, entryFeeEur: e.target.value };
                        setEditing({ ...editing, stops: next });
                      }}
                      className="rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder={`Resumo tooltip (${activeLocale.toUpperCase()})`}
                      value={stop.translations[activeLocale].shortDescription}
                      onChange={(e) => {
                        const next = [...editing.stops];
                        next[idx] = {
                          ...stop,
                          translations: {
                            ...stop.translations,
                            [activeLocale]: {
                              ...stop.translations[activeLocale],
                              shortDescription: e.target.value,
                            },
                          },
                        };
                        setEditing({ ...editing, stops: next });
                      }}
                      className="rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      placeholder={`Detalhes itinerário (${activeLocale.toUpperCase()})`}
                      value={stop.translations[activeLocale].details}
                      onChange={(e) => {
                        const next = [...editing.stops];
                        next[idx] = {
                          ...stop,
                          translations: {
                            ...stop.translations,
                            [activeLocale]: {
                              ...stop.translations[activeLocale],
                              details: e.target.value,
                            },
                          },
                        };
                        setEditing({ ...editing, stops: next });
                      }}
                      className="rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>

                  <MultiMediaUploadField
                    label="Fotos do ponto (opcional — exibe carrossel no tooltip do mapa)"
                    folder="stops"
                    values={stop.imageUrls}
                    onChange={(urls) => {
                      const next = [...editing.stops];
                      next[idx] = { ...stop, imageUrls: urls };
                      setEditing({ ...editing, stops: next });
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Faixas de Preço */}
            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Faixas de Preço ({activeLocale.toUpperCase()})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      pricingTiers: [
                        ...editing.pricingTiers,
                        {
                          order: editing.pricingTiers.length + 1,
                          maxGuests: 4,
                          priceEur: 300,
                          translations: {
                            pt: { label: "" },
                            en: { label: "" },
                            es: { label: "" },
                          },
                        },
                      ],
                    })
                  }
                  className="cursor-pointer rounded-lg border border-white/20 px-2.5 py-1 text-xs text-white hover:bg-white/10"
                >
                  + Adicionar Faixa
                </button>
              </div>

              {editing.pricingTiers.map((tier, idx) => (
                <div
                  key={idx}
                  className="grid items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 p-3 sm:grid-cols-4"
                >
                  <input
                    type="text"
                    required={activeLocale === "pt"}
                    placeholder={`Rótulo (${activeLocale.toUpperCase()})`}
                    value={tier.translations[activeLocale].label}
                    onChange={(e) => {
                      const next = [...editing.pricingTiers];
                      next[idx] = {
                        ...tier,
                        translations: {
                          ...tier.translations,
                          [activeLocale]: { label: e.target.value },
                        },
                      };
                      setEditing({ ...editing, pricingTiers: next });
                    }}
                    className="sm:col-span-2 rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                  />
                  <input
                    type="number"
                    min={1}
                    required
                    placeholder="Máx. pax"
                    value={tier.maxGuests}
                    onChange={(e) => {
                      const next = [...editing.pricingTiers];
                      next[idx] = { ...tier, maxGuests: Number(e.target.value) };
                      setEditing({ ...editing, pricingTiers: next });
                    }}
                    className="rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      step="0.01"
                      required
                      placeholder="EUR"
                      value={tier.priceEur}
                      onChange={(e) => {
                        const next = [...editing.pricingTiers];
                        next[idx] = { ...tier, priceEur: Number(e.target.value) };
                        setEditing({ ...editing, pricingTiers: next });
                      }}
                      className="w-full rounded-lg border border-white/15 bg-zinc-950 px-2.5 py-1.5 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          pricingTiers: editing.pricingTiers.filter(
                            (_, i) => i !== idx,
                          ),
                        })
                      }
                      className="cursor-pointer text-rose-400 hover:text-rose-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {error && <p className="text-xs text-rose-400">{error}</p>}

            <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-xl border border-white/15 px-4 py-2 text-xs text-zinc-300 hover:bg-white/10"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="cursor-pointer rounded-xl bg-amber-300 px-5 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-200 disabled:opacity-60"
              >
                {saving ? "A guardar..." : "Guardar Passeio"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
