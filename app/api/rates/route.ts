import { NextResponse } from "next/server";
import { getExchangeRates } from "@/lib/services/currency";

export async function GET(): Promise<NextResponse> {
  const data = await getExchangeRates();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
