"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Check, Plus, Sparkles, Star, Trash2, X } from "lucide-react";

export interface AdminTestimonialItem {
  id: string;
  tourId: string | null;
  tourTitle: string | null;
  authorName: string;
  authorCity: string | null;
  rating: number;
  comment: string;
  locale: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  isFeatured: boolean;
  createdAt: string;
}

export interface TourSelectOption {
  id: string;
  title: string;
}

const STATUS_BADGE: Record<AdminTestimonialItem["status"], string> = {
  PENDING: "bg-amber-300/20 text-amber-300",
  APPROVED: "bg-emerald-500/20 text-emerald-300",
  REJECTED: "bg-rose-500/20 text-rose-300",
};

export function TestimonialsManager({
  initialTestimonials,
  tours,
}: {
  initialTestimonials: AdminTestimonialItem[];
  tours: TourSelectOption[];
}) {
  const router = useRouter();
  const [authorName, setAuthorName] = useState("");
  const [authorCity, setAuthorCity] = useState("");
  const [tourId, setTourId] = useState(tours[0]?.id ?? "");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isFeatured, setIsFeatured] = useState(true);
  const [saving, setSaving] = useState(false);

  async function patchItem(
    id: string,
    payload: {
      status?: AdminTestimonialItem["status"];
      isFeatured?: boolean;
    },
  ): Promise<void> {
    await fetch(`/api/admin/testimonials/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    router.refresh();
  }

  async function handleDelete(id: string): Promise<void> {
    if (!window.confirm("Remover este depoimento?")) return;
    await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    router.refresh();
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setSaving(true);
    await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tourId: tourId || null,
        authorName,
        authorCity: authorCity || null,
        rating,
        comment,
        locale: "pt",
        status: "APPROVED",
        isFeatured,
      }),
    });
    setAuthorName("");
    setAuthorCity("");
    setComment("");
    setSaving(false);
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Moderação de Depoimentos
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Aprove, rejeite ou destaque depoimentos de clientes na Home e nos passeios.
        </p>
      </div>

      {/* Criação manual pelo Admin */}
      <form
        onSubmit={handleCreate}
        className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5"
      >
        <h2 className="text-sm font-semibold text-white">
          Adicionar Depoimento Manualmente
        </h2>
        <div className="grid gap-3 sm:grid-cols-4">
          <input
            type="text"
            required
            placeholder="Nome do cliente"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            className="rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
          />
          <input
            type="text"
            placeholder="Cidade / País"
            value={authorCity}
            onChange={(e) => setAuthorCity(e.target.value)}
            className="rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
          />
          <select
            value={tourId}
            onChange={(e) => setTourId(e.target.value)}
            className="rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
          >
            <option value="">Geral (Sem passeio específico)</option>
            {tours.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r} estrelas
              </option>
            ))}
          </select>
        </div>

        <textarea
          required
          minLength={5}
          rows={2}
          placeholder="Texto do depoimento..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs text-zinc-300">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            Destacar na Home
          </label>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-amber-300 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-200 disabled:opacity-60"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{saving ? "A guardar..." : "Publicar Depoimento"}</span>
          </button>
        </div>
      </form>

      {/* Fila de moderação */}
      <div className="space-y-3">
        {initialTestimonials.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-white">
                    {item.authorName}
                  </span>
                  {item.authorCity && (
                    <span className="text-xs text-zinc-400">
                      · {item.authorCity}
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_BADGE[item.status]}`}
                  >
                    {item.status}
                  </span>
                  {item.isFeatured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-300/20 px-2 py-0.5 text-[11px] text-amber-300">
                      <Sparkles className="h-3 w-3" />
                      Destaque Home
                    </span>
                  )}
                </div>

                {item.tourTitle && (
                  <p className="mt-1 text-xs text-amber-300">{item.tourTitle}</p>
                )}

                <div className="mt-2 flex items-center gap-0.5">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-amber-300 text-amber-300"
                    />
                  ))}
                </div>

                <p className="mt-2 text-sm text-zinc-200">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {item.status !== "APPROVED" && (
                  <button
                    type="button"
                    onClick={() => patchItem(item.id, { status: "APPROVED" })}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-emerald-500/20 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/30"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Aprovar
                  </button>
                )}
                {item.status !== "REJECTED" && (
                  <button
                    type="button"
                    onClick={() => patchItem(item.id, { status: "REJECTED" })}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-rose-500/20 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/30"
                  >
                    <X className="h-3.5 w-3.5" />
                    Rejeitar
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    patchItem(item.id, { isFeatured: !item.isFeatured })
                  }
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs transition ${
                    item.isFeatured
                      ? "border-amber-300/50 bg-amber-300/15 text-amber-300"
                      : "border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10"
                  }`}
                >
                  {item.isFeatured ? "Remover Destaque" : "Destacar na Home"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="cursor-pointer rounded-lg p-1.5 text-rose-400 hover:bg-rose-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
