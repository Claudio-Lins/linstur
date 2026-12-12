import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCityWeather } from "@/lib/services/weather";
import { SUPPORTED_LOCALES } from "@/lib/translations";

const querySchema = z.object({
  city: z.string().min(1).max(80).default("Lisbon"),
  locale: z.enum(SUPPORTED_LOCALES).default("pt"),
});

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const parsed = querySchema.safeParse({
    city: searchParams.get("city") ?? "Lisbon",
    locale: searchParams.get("locale") ?? "pt",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid weather query parameters" },
      { status: 400 },
    );
  }

  const weather = await getCityWeather(parsed.data.city, parsed.data.locale);
  return NextResponse.json(
    { weather },
    {
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
      },
    },
  );
}
