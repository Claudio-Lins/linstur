import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const MEDIA_BUCKET = "linstour-media";

export type MediaFolder = "hero" | "tours" | "stops";

function getSupabaseAdmin(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables",
    );
  }

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Faz upload de um arquivo de imagem para o bucket público no Supabase Storage
 * e retorna a URL pública final.
 */
export async function uploadMediaFile(
  file: File | Blob,
  folder: MediaFolder,
  fileName: string,
): Promise<{ publicUrl: string; path: string }> {
  const supabase = getSupabaseAdmin();
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
  const path = `${folder}/${Date.now()}-${safeName}`;

  const arrayBuffer = await file.arrayBuffer();
  let { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, arrayBuffer, {
      contentType: file.type || "image/jpeg",
      upsert: false,
    });

  if (error && error.message.toLowerCase().includes("bucket")) {
    await supabase.storage.createBucket(MEDIA_BUCKET, { public: true });
    const retry = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(path, arrayBuffer, {
        contentType: file.type || "image/jpeg",
        upsert: false,
      });
    error = retry.error;
  }

  if (error) {
    throw new Error(`Supabase Storage upload failed: ${error.message}`);
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return { publicUrl: data.publicUrl, path };
}

/**
 * Remove um arquivo do Supabase Storage a partir da URL pública,
 * ignorando arquivos locais (/home/...).
 */
export async function deleteMediaByUrl(publicUrl: string): Promise<void> {
  if (!publicUrl.includes(`/storage/v1/object/public/${MEDIA_BUCKET}/`)) {
    return;
  }

  const parts = publicUrl.split(`/storage/v1/object/public/${MEDIA_BUCKET}/`);
  const path = parts[1];
  if (!path) return;

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.storage.from(MEDIA_BUCKET).remove([path]);
  if (error) {
    throw new Error(`Supabase Storage delete failed: ${error.message}`);
  }
}
