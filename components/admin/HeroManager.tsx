"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { MediaUploadField } from "@/components/admin/MediaUploadField";

export interface AdminHeroItem {
  id: string;
  imageUrl: string;
  title: string | null;
  location: string | null;
  order: number;
  isActive: boolean;
}

export function HeroManager({ initialImages }: { initialImages: AdminHeroItem[] }) {
  const router = useRouter();
  const [imageUrl, setImageUrl] = useState("");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [order, setOrder] = useState(initialImages.length + 1);
  const [saving, setSaving] = useState(false);

  async function handleAdd(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!imageUrl) return;
    setSaving(true);

    await fetch("/api/admin/hero", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        imageUrl,
        title: title || null,
        location: location || null,
        order,
        isActive: true,
      }),
    });

    setImageUrl("");
    setTitle("");
    setLocation("");
    setOrder((o) => o + 1);
    setSaving(false);
    router.refresh();
  }

  async function toggleActive(item: AdminHeroItem): Promise<void> {
    await fetch(`/api/admin/hero/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !item.isActive }),
    });
    router.refresh();
  }

  async function handleDelete(id: string): Promise<void> {
    if (!window.confirm("Remover esta imagem do Hero?")) return;
    await fetch(`/api/admin/hero/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">Imagens do Hero</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Fotos em tela cheia na Home que alternam automaticamente a cada 3 minutos.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5"
      >
        <h2 className="text-sm font-semibold text-white">Adicionar Nova Imagem</h2>
        <MediaUploadField
          label="Arquivo ou URL da Imagem"
          folder="hero"
          value={imageUrl}
          onChange={setImageUrl}
          placeholder="https://... ou /home/..."
        />
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            placeholder="Título (ex: Torre de Belém)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
          />
          <input
            type="text"
            placeholder="Localização (ex: Lisboa, Portugal)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
          />
          <input
            type="number"
            placeholder="Ordem"
            value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            className="rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
          />
        </div>
        <button
          type="submit"
          disabled={saving || !imageUrl}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-amber-300 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-200 disabled:opacity-60"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{saving ? "A adicionar..." : "Adicionar ao Hero"}</span>
        </button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {initialImages.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
          >
            <div className="relative h-44 w-full">
              <Image
                src={item.imageUrl}
                alt={item.title ?? "Hero"}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-white">
                  {item.title ?? "Sem título"}
                </div>
                <div className="truncate text-xs text-zinc-400">
                  {item.location ?? "—"} · Ordem #{item.order}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleActive(item)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium ${
                    item.isActive
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-zinc-700 text-zinc-300"
                  }`}
                >
                  {item.isActive ? "Ativa" : "Oculta"}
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
