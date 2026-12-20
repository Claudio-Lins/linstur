"use client";

import { useState, type ChangeEvent } from "react";
import { Upload } from "lucide-react";
import type { MediaFolder } from "@/lib/supabase";
import { compressImageForUpload } from "@/lib/client-image";

interface MediaUploadFieldProps {
  label: string;
  folder: MediaFolder;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
}

export function MediaUploadField({
  label,
  folder,
  value,
  onChange,
  placeholder = "/home/...",
}: MediaUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(
    event: ChangeEvent<HTMLInputElement>,
  ): Promise<void> {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      const fileToUpload = await compressImageForUpload(file);
      const formData = new FormData();
      formData.append("file", fileToUpload);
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
        // Resposta não-JSON
      }

      if (!response.ok || !data.publicUrl) {
        setError(data.error ?? `Erro HTTP ${response.status} no upload`);
        return;
      }

      onChange(data.publicUrl);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Falha de rede ao enviar imagem",
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-xs text-zinc-300">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white outline-none focus:border-amber-300"
        />
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/20">
          <Upload className="h-3.5 w-3.5 text-amber-300" />
          <span>{uploading ? "A enviar..." : "Upload"}</span>
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      </div>
      {error && <p className="text-[11px] text-rose-400">{error}</p>}
    </div>
  );
}
