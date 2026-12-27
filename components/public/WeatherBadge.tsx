// components/public/WeatherBadge.tsx
import { CloudSun } from "lucide-react";
import type { WeatherInfo } from "@/lib/services/weather";

interface WeatherBadgeProps {
  weather: WeatherInfo | null;
  variant?: "glass" | "solid";
}

export function WeatherBadge({
  weather,
  variant = "glass",
}: WeatherBadgeProps) {
  if (!weather) {
    return null;
  }

  const surface =
    variant === "solid"
      ? "border-surface-border bg-background/90 text-foreground shadow-lg"
      : "border-surface-border bg-surface text-foreground/90";

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs backdrop-blur-md ${surface}`}
    >
      <CloudSun className="h-3.5 w-3.5 text-accent" />
      <span className="font-medium">{weather.city}</span>
      <span className="font-semibold">{weather.tempC}°C</span>
      <span className="hidden capitalize text-foreground/70 sm:inline">
        · {weather.description}
      </span>
    </div>
  );
}
