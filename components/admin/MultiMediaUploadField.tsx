"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import { Plus, Upload, X } from "lucide-react";
import type { MediaFolder } from "@/lib/storage";
import { compressImageForUpload } from "@/lib/client-image";

interface MultiMediaUploadFieldProps {
  label: string;
  folder: MediaFolder;
  values: string[];
  onChange: (urls: string[]) => void;
}

export function MultiMediaUploadField({
  label,
  folder,
  values,
  onChange,
}: MultiMediaUploadFieldProps) {
  const [urlInput, setUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFilesChange(
    event: ChangeEvent<HTMLInputElement>,
  ): Promise<void> {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);
    const uploaded: string[] = [];

    try {
      for (const rawFile of Array.from(files)) {
        const file = await compressImageForUpload(rawFile);
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", folder);

        const response = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        const rawText = await response.text();
        let data: { publicUrl?: string; error?: string } = {};
        try {
          data = JSON.parse(rawText) as { publicUrl?: string; error?: string };
        } catch {
          // Resposta não-JSON (ex: HTTP 413 Payload Too Large)
        }

        if (!response.ok || !data.publicUrl) {
          setError(
            data.error ??
              `Erro HTTP ${response.status} ao enviar ${rawFile.name}`,
          );
          continue;
        }
        uploaded.push(data.publicUrl);
      }

      if (uploaded.length > 0) {
        onChange([...values, ...uploaded]);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Falha de rede ao enviar imagens",
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  function handleAddUrl(): void {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    onChange([...values, trimmed]);
    setUrlInput("");
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs text-zinc-300">{label}</label>

      {values.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {values.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className="group relative h-16 w-24 overflow-hidden rounded-lg border border-white/15 bg-zinc-900"
            >
              <Image
                src={url}
                alt={`Foto ${idx + 1}`}
                fill
                sizes="96px"
                unoptimized
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => onChange(values.filter((_, i) => i !== idx))}
                aria-label="Remover imagem"
                className="absolute right-1 top-1 cursor-pointer rounded-full bg-black/75 p-0.5 text-white opacity-90 hover:bg-rose-600"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAddUrl();
            }
          }}
          placeholder="Colar URL (https://...) e clicar +"
          className="min-w-[180px] flex-1 rounded-xl border border-white/15 bg-zinc-950 px-3 py-1.5 text-xs text-white outline-none focus:border-amber-300"
        />
        <button
          type="button"
          onClick={handleAddUrl}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs text-white hover:bg-white/15"
        >
          <Plus className="h-3.5 w-3.5 text-amber-300" />
        </button>

        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/20">
          <Upload className="h-3.5 w-3.5 text-amber-300" />
          <span>{uploading ? "A enviar..." : "Upload múltiplo"}</span>
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={uploading}
            onChange={handleFilesChange}
            className="hidden"
          />
        </label>
      </div>

      {error && <p className="text-[11px] text-rose-400">{error}</p>}
    </div>
  );
}
