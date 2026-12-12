import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { SUPPORTED_LOCALES } from "@/lib/translations";
import { SUPPORTED_CURRENCIES } from "@/lib/services/currency";
import { CURRENCY_COOKIE, LOCALE_COOKIE } from "@/lib/preferences";

const preferencesSchema = z.object({
  locale: z.enum(SUPPORTED_LOCALES).optional(),
  currency: z.enum(SUPPORTED_CURRENCIES).optional(),
});

export async function POST(request: NextRequest): Promise<NextResponse> {
  const body: unknown = await request.json();
  const parsed = preferencesSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid preferences" }, { status: 400 });
  }

  const response = NextResponse.json({ ok: true });
  const maxAge = 60 * 60 * 24 * 365;

  if (parsed.data.locale) {
    response.cookies.set(LOCALE_COOKIE, parsed.data.locale, {
      path: "/",
      maxAge,
      sameSite: "lax",
    });
  }

  if (parsed.data.currency) {
    response.cookies.set(CURRENCY_COOKIE, parsed.data.currency, {
      path: "/",
      maxAge,
      sameSite: "lax",
    });
  }

  return response;
}
