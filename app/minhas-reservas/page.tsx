// app/minhas-reservas/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { ArrowLeft, Calendar, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/auth-guard";
import { getUserPreferences } from "@/lib/preferences";
import { getDictionary } from "@/lib/i18n/dictionary";
import {
  getLocalizedField,
  tourLocaleContentSchema,
  tierLocaleContentSchema,
} from "@/lib/translations";
import { MyBookingsLoginPrompt } from "@/components/public/MyBookingsLoginPrompt";
import { ThemeToggle } from "@/components/public/ThemeToggle";

const STATUS_BADGE: Record<
  "NEW" | "CONTACTED" | "CONFIRMED" | "ARCHIVED",
  string
> = {
  NEW: "bg-accent-soft-bg text-accent",
  CONTACTED: "bg-info-soft-bg text-info",
  CONFIRMED: "bg-success-soft-bg text-success",
  ARCHIVED: "bg-surface-strong text-muted-foreground",
};

async function MyBookingsContent() {
  await connection();
  const [{ locale }, session] = await Promise.all([
    getUserPreferences(),
    getServerSession(),
  ]);
  const dict = getDictionary(locale);

  if (!session) {
    return (
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-foreground/65 transition hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-accent" />
            <span>{dict.backToHome}</span>
          </Link>
          <ThemeToggle label={dict.themeToggle} />
        </div>

        <div className="rounded-3xl border border-surface-border bg-surface-soft p-8 text-center backdrop-blur-xl">
          <h1 className="text-2xl font-semibold text-foreground">
            {dict.myBookingsTitle}
          </h1>
          <p className="mt-2 text-sm text-foreground/65">
            {dict.myBookingsLoginPrompt}
          </p>
          <div className="mt-6">
            <MyBookingsLoginPrompt label={dict.continueWithGoogle} />
          </div>
        </div>
      </div>
    );
  }

  const orConditions: Array<Record<string, unknown>> = [
    { userId: session.user.id },
  ];
  if (session.user.emailVerified && session.user.email) {
    orConditions.push({
      customerEmail: { equals: session.user.email, mode: "insensitive" },
    });
  }

  const inquiries = await prisma.bookingInquiry.findMany({
    where: { OR: orConditions },
    orderBy: { createdAt: "desc" },
    include: { tour: true, pricingTier: true },
  });

  return (
    <div className="mx-auto min-h-screen max-w-4xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-foreground/65 transition hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-accent" />
          <span>{dict.backToHome}</span>
        </Link>
        <ThemeToggle label={dict.themeToggle} />
      </div>

      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          {dict.myBookingsTitle}
        </h1>
        <p className="mt-1 text-sm text-foreground/65">
          {dict.myBookingsSubtitle} ({session.user.email})
        </p>
      </div>

      {inquiries.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-surface-border bg-surface-soft p-8 text-center text-sm text-foreground/65">
          {dict.myBookingsEmpty}
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {inquiries.map((inq) => {
            const tourTitle =
              getLocalizedField(
                inq.tour.translations,
                locale,
                tourLocaleContentSchema,
              )?.title ?? inq.tour.slug;
            const tierLabel = inq.pricingTier
              ? getLocalizedField(
                  inq.pricingTier.translations,
                  locale,
                  tierLocaleContentSchema,
                )?.label
              : null;

            return (
              <div
                key={inq.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-surface-border bg-surface-soft p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-base font-semibold text-foreground">
                      {tourTitle}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${STATUS_BADGE[inq.status]}`}
                    >
                      {dict.statusLabels[inq.status]}
                    </span>
                  </div>
                  {tierLabel && (
                    <p className="mt-1 text-xs text-accent">{tierLabel}</p>
                  )}
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-foreground/65">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {inq.preferredDate.toISOString().split("T")[0]}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {inq.guestsCount}
                    </span>
                  </div>
                </div>

                <Link
                  href={`/tours/${inq.tour.slug}`}
                  className="rounded-xl border border-surface-border bg-surface-soft px-3.5 py-2 text-xs font-medium text-foreground transition hover:bg-surface-hover"
                >
                  {dict.viewTour}
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function MyBookingsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-surface-border border-t-accent" />
        </div>
      }
    >
      <MyBookingsContent />
    </Suspense>
  );
}
