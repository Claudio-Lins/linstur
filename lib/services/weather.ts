import { z } from "zod";
import type { SupportedLocale } from "@/lib/translations";

export interface WeatherInfo {
  city: string;
  tempC: number;
  feelsLikeC: number;
  description: string;
  iconCode: string;
}

const openWeatherResponseSchema = z.object({
  name: z.string(),
  main: z.object({
    temp: z.number(),
    feels_like: z.number(),
  }),
  weather: z
    .array(
      z.object({
        description: z.string(),
        icon: z.string(),
      }),
    )
    .min(1),
});

/**
 * Consulta o clima atual na OpenWeatherMap para uma cidade portuguesa,
 * utilizando cache Next.js de 30 minutos e degradação graciosa (retorna null em falhas).
 */
export async function getCityWeather(
  city: string,
  locale: SupportedLocale = "pt",
): Promise<WeatherInfo | null> {
  const apiKey = process.env.SECRET_KEY_WEATHER_LISBON;
  if (!apiKey) {
    return null;
  }

  const normalizedCity = city.trim() || "Lisbon";

  try {
    const query = encodeURIComponent(`${normalizedCity},PT`);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${query}&units=metric&lang=${locale}&appid=${apiKey}`;

    const response = await fetch(url, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      throw new Error(`OpenWeatherMap HTTP ${response.status}`);
    }

    const json: unknown = await response.json();
    const parsed = openWeatherResponseSchema.safeParse(json);
    if (!parsed.success) {
      throw new Error("Unexpected OpenWeatherMap response shape");
    }

    const firstWeather = parsed.data.weather[0];
    return {
      city: parsed.data.name,
      tempC: Math.round(parsed.data.main.temp),
      feelsLikeC: Math.round(parsed.data.main.feels_like),
      description: firstWeather.description,
      iconCode: firstWeather.icon,
    };
  } catch (error) {
    console.warn(`[WeatherService] Failed for ${normalizedCity}:`, error);
    return null;
  }
}
