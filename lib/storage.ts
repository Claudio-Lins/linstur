import { del, put } from "@vercel/blob";

export type MediaFolder = "hero" | "tours" | "stops";

/**
 * Faz upload de um arquivo de imagem para o Vercel Blob (público)
 * e retorna a URL pública final.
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

  const blob = await put(pathname, file, {
    access: "public",
    contentType: file.type || "image/jpeg",
  });

  return { publicUrl: blob.url, path: blob.pathname };
}

/**
 * Remove um arquivo do Vercel Blob a partir da URL pública,
 * ignorando arquivos locais (/home/...) ou URLs externas.
 */
export async function deleteMediaByUrl(publicUrl: string): Promise<void> {
  if (!publicUrl.includes(".blob.vercel-storage.com")) {
    return;
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return;
  }

  await del(publicUrl);
}
