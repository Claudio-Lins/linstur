import { CloudSun } from "lucide-react";
import type { WeatherInfo } from "@/lib/services/weather";

interface WeatherBadgeProps {
  weather: WeatherInfo | null;
}

export function WeatherBadge({ weather }: WeatherBadgeProps) {
  if (!weather) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white/90 backdrop-blur-md">
      <CloudSun className="h-3.5 w-3.5 text-amber-300" />
      <span className="font-medium">{weather.city}</span>
      <span className="font-semibold">{weather.tempC}°C</span>
      <span className="hidden capitalize text-white/70 sm:inline">
        · {weather.description}
      </span>
    </div>
  );
}
