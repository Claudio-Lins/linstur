import { Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { ResolvedSiteSettings } from "@/lib/site-settings";
import type { UiDictionary } from "@/lib/i18n/dictionary";

interface SiteFooterProps {
  settings: ResolvedSiteSettings;
  dict: UiDictionary;
}

export function SiteFooter({ settings, dict }: SiteFooterProps) {
  const whatsappDigits = settings.whatsappNumber.replace(/\D/g, "");
  const cleanInstagram = settings.instagramHandle.replace(/^@/, "");

  return (
    <footer className="relative z-10 border-t border-white/15 bg-black/55 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3">
        {/* Identificação da empresa */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/logos/linstur_lg_07.png"
              alt={settings.companyName}
              className="h-10 w-auto"
            />
            <div>
              <p className="text-sm font-semibold text-white">
                {settings.companyName}
              </p>
              {settings.rnaatLicense && (
                <p className="inline-flex items-center gap-1 text-[11px] text-amber-300">
                  <ShieldCheck className="h-3 w-3" />
                  {settings.rnaatLicense}
                </p>
              )}
            </div>
          </div>
          <p className="text-xs leading-relaxed text-white/65">
            {dict.brandTagline}
          </p>
        </div>

        {/* Contato Direto */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white/70">
            {dict.contactHeading}
          </h3>
          <div className="flex flex-col gap-2 text-xs text-white/80">
            {whatsappDigits && (
              <a
                href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                  dict.whatsappDefaultMessage,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-emerald-300"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                <span>
                  WhatsApp{settings.phoneDisplay ? ` · ${settings.phoneDisplay}` : ""}
                </span>
              </a>
            )}
            {settings.phoneDisplay && !whatsappDigits && (
              <a
                href={`tel:${settings.phoneDisplay.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-amber-300" />
                <span>{settings.phoneDisplay}</span>
              </a>
            )}
            {settings.contactEmail && (
              <a
                href={`mailto:${settings.contactEmail}`}
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-amber-300" />
                <span>{settings.contactEmail}</span>
              </a>
            )}
            {cleanInstagram && (
              <a
                href={`https://instagram.com/${cleanInstagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-pink-300"
              >
                <svg
                  className="h-3.5 w-3.5 text-pink-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@{cleanInstagram}</span>
              </a>
            )}
          </div>
        </div>

        {/* Garantias & Pagamento */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white/70">
            {dict.policiesHeading}
          </h3>
          <p className="text-xs leading-relaxed text-white/80">
            {settings.paymentInfo}
          </p>
          <p className="text-xs leading-relaxed text-emerald-300/90">
            {settings.cancellationPolicy}
          </p>
        </div>
      </div>
    </footer>
  );
}
