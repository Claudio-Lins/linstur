// lib/storage.ts
import { del, put } from "@vercel/blob";

// ALTERAÇÃO (02/01/2027): adiciona pasta "car" para fotos do carro (CMS)
export type MediaFolder = "hero" | "tours" | "stops" | "car";

/**
 * Faz upload de um arquivo de imagem para o Vercel Blob.
 * Suporta tanto stores públicas (URL direta da CDN) quanto privadas (proxy via /api/media).
 */
export async function uploadMediaFile(
  file: File | Blob,
  folder: MediaFolder,
  fileName: string,
): Promise<{ publicUrl: string; path: string }> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error(
      "Missing BLOB_READ_WRITE_TOKEN environment variable. Create a Blob store in Vercel Storage.",
    );
  }

  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
  const pathname = `linstour/${folder}/${Date.now()}-${safeName}`;
  const contentType = file.type || "image/jpeg";

  try {
    const blob = await put(pathname, file, {
      access: "public",
      contentType,
    });
    return { publicUrl: blob.url, path: blob.pathname };
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (!message.toLowerCase().includes("private")) {
      throw err;
    }

    const privateBlob = await put(pathname, file, {
      access: "private",
      contentType,
    });
    return {
      publicUrl: `/api/media?pathname=${encodeURIComponent(privateBlob.pathname)}`,
      path: privateBlob.pathname,
    };
  }
}

/**
 * Remove um arquivo do Vercel Blob a partir da URL pública ou /api/media?pathname=...
 */
export async function deleteMediaByUrl(publicUrl: string): Promise<void> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return;
  }

  if (publicUrl.startsWith("/api/media?pathname=")) {
    const pathname = decodeURIComponent(
      publicUrl.replace("/api/media?pathname=", ""),
    );
    if (pathname) {
      await del(pathname);
    }
    return;
  }

  if (publicUrl.includes(".blob.vercel-storage.com")) {
    await del(publicUrl);
  }
}
