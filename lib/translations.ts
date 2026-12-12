import { z } from "zod";

export const SUPPORTED_LOCALES = ["pt", "en", "es"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const tourLocaleContentSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().default(""),
  description: z.string().min(1),
  highlights: z.array(z.string()).default([]),
});

export type TourLocaleContent = z.infer<typeof tourLocaleContentSchema>;

export const stopLocaleContentSchema = z.object({
  name: z.string().min(1),
  shortDescription: z.string().default(""),
  details: z.string().default(""),
});

export type StopLocaleContent = z.infer<typeof stopLocaleContentSchema>;

export const tierLocaleContentSchema = z.object({
  label: z.string().min(1),
});

export type TierLocaleContent = z.infer<typeof tierLocaleContentSchema>;

/**
 * Extrai o conteúdo traduzido de um campo JSON multi-idioma,
 * realizando fallback automático para "pt" caso o idioma solicitado esteja ausente.
 */
export function getLocalizedField<T extends Record<string, unknown>>(
  translations: unknown,
  locale: SupportedLocale,
  schema: z.ZodType<T>,
): T | null {
  if (!translations || typeof translations !== "object") {
    return null;
  }

  const record = translations as Record<string, unknown>;
  const candidate = record[locale] ?? record["pt"];
  const parsed = schema.safeParse(candidate);
  if (parsed.success) {
    return parsed.data;
  }

  if (locale !== "pt" && record["pt"]) {
    const fallback = schema.safeParse(record["pt"]);
    if (fallback.success) {
      return fallback.data;
    }
  }

  return null;
}

/**
 * Formata a duração de uma paragem em minutos para exibição legível (ex: "45 min", "1h 30min", "2h").
 */
export function formatStopDuration(minutes: number | null | undefined): string | null {
  if (minutes === null || minutes === undefined || minutes <= 0) {
    return null;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}min`;
}
