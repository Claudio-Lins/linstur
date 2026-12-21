import { CalendarCheck2, CreditCard, ShieldCheck } from "lucide-react";
import type { ResolvedSiteSettings } from "@/lib/site-settings";

export function AboutTrustSection({
  settings,
}: {
  settings: ResolvedSiteSettings;
}) {
  return (
    <section className="mt-14 rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl sm:p-8">
      <div className="grid gap-6 lg:grid-cols-3 lg:items-center">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-white">
            {settings.aboutTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-white/80">
            {settings.aboutText}
          </p>
          {settings.rnaatLicense && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-medium text-amber-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{settings.rnaatLicense}</span>
            </div>
          )}
        </div>

        <div className="space-y-3 border-t border-white/15 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div className="flex items-start gap-2.5 text-xs text-white/85">
            <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span>{settings.cancellationPolicy}</span>
          </div>
          <div className="flex items-start gap-2.5 text-xs text-white/85">
            <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <span>{settings.paymentInfo}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
