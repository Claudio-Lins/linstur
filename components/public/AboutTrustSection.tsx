// components/public/AboutTrustSection.tsx
import { CalendarCheck2, CreditCard, ShieldCheck } from "lucide-react";
import type { ResolvedSiteSettings } from "@/lib/site-settings";

export function AboutTrustSection({
  settings,
}: {
  settings: ResolvedSiteSettings;
}) {
  return (
    <section className="mt-14 rounded-3xl border border-surface-border bg-surface p-6 backdrop-blur-xl sm:p-8">
      <div className="grid gap-6 lg:grid-cols-3 lg:items-center">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-foreground">
            {settings.aboutTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-foreground/80">
            {settings.aboutText}
          </p>
          {settings.rnaatLicense && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-accent-soft-border bg-accent-soft-bg px-3 py-1 text-xs font-medium text-accent">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{settings.rnaatLicense}</span>
            </div>
          )}
        </div>

        <div className="space-y-3 border-t border-surface-border pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div className="flex items-start gap-2.5 text-xs text-foreground/85">
            <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            <span>{settings.cancellationPolicy}</span>
          </div>
          <div className="flex items-start gap-2.5 text-xs text-foreground/85">
            <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{settings.paymentInfo}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
