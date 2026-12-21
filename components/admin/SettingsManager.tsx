"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Save } from "lucide-react";
import { SUPPORTED_LOCALES, type SupportedLocale } from "@/lib/translations";
import type { SiteSettingsLocaleContent } from "@/lib/site-settings";

export interface AdminSiteSettingsDraft {
  companyName: string;
  whatsappNumber: string;
  phoneDisplay: string;
  contactEmail: string;
  instagramHandle: string;
  rnaatLicense: string;
  translations: Record<SupportedLocale, SiteSettingsLocaleContent>;
}

export function SettingsManager({
  initialSettings,
}: {
  initialSettings: AdminSiteSettingsDraft;
}) {
  const router = useRouter();
  const [form, setForm] = useState<AdminSiteSettingsDraft>(initialSettings);
  const [activeLocale, setActiveLocale] = useState<SupportedLocale>("pt");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);

    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const resJson = (await response.json()) as { error?: string };
        setError(resJson.error ?? "Erro ao guardar configurações");
        setSaving(false);
        return;
      }

      setSaving(false);
      setSaved(true);
      router.refresh();
    } catch {
      setError("Erro de rede ao guardar configurações");
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Configurações & Confiança
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Canais de contato direto (WhatsApp, Instagram, e-mail), identificação da empresa, formas de pagamento e política de cancelamento.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Canais de Contato e Empresa */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-sm font-semibold text-white">
            Empresa & Canais de Contato
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-zinc-300">
                Nome da Empresa
              </label>
              <input
                type="text"
                required
                value={form.companyName}
                onChange={(e) =>
                  setForm({ ...form, companyName: e.target.value })
                }
                className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-zinc-300">
                WhatsApp (apenas dígitos com DDI, ex: 351912345678)
              </label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) =>
                  setForm({ ...form, whatsappNumber: e.target.value })
                }
                placeholder="351912345678"
                className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-zinc-300">
                Telefone formatado (ex: +351 912 345 678)
              </label>
              <input
                type="text"
                value={form.phoneDisplay}
                onChange={(e) =>
                  setForm({ ...form, phoneDisplay: e.target.value })
                }
                placeholder="+351 912 345 678"
                className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-zinc-300">
                E-mail de Contato
              </label>
              <input
                type="email"
                required
                value={form.contactEmail}
                onChange={(e) =>
                  setForm({ ...form, contactEmail: e.target.value })
                }
                className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-zinc-300">
                Instagram (sem @)
              </label>
              <input
                type="text"
                value={form.instagramHandle}
                onChange={(e) =>
                  setForm({ ...form, instagramHandle: e.target.value })
                }
                placeholder="linstur_portugal"
                className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-zinc-300">
                Licença RNAAT / Registo (opcional)
              </label>
              <input
                type="text"
                value={form.rnaatLicense}
                onChange={(e) =>
                  setForm({ ...form, rnaatLicense: e.target.value })
                }
                placeholder="RNAAT 0000/2026"
                className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
              />
            </div>
          </div>
        </div>

        {/* Textos Multi-idioma: Quem Somos, Pagamento, Cancelamento */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">
              Quem Somos, Pagamento & Cancelamento
            </h2>
            <div className="flex gap-1">
              {SUPPORTED_LOCALES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setActiveLocale(loc)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold uppercase ${
                    activeLocale === loc
                      ? "bg-amber-300 text-zinc-950"
                      : "bg-white/10 text-zinc-300"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-zinc-300">
              Título &ldquo;Quem Somos&rdquo; ({activeLocale.toUpperCase()})
            </label>
            <input
              type="text"
              value={form.translations[activeLocale].aboutTitle}
              onChange={(e) =>
                setForm({
                  ...form,
                  translations: {
                    ...form.translations,
                    [activeLocale]: {
                      ...form.translations[activeLocale],
                      aboutTitle: e.target.value,
                    },
                  },
                })
              }
              className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-zinc-300">
              Texto &ldquo;Quem Somos&rdquo; ({activeLocale.toUpperCase()})
            </label>
            <textarea
              rows={3}
              value={form.translations[activeLocale].aboutText}
              onChange={(e) =>
                setForm({
                  ...form,
                  translations: {
                    ...form.translations,
                    [activeLocale]: {
                      ...form.translations[activeLocale],
                      aboutText: e.target.value,
                    },
                  },
                })
              }
              className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-zinc-300">
                Formas de Pagamento ({activeLocale.toUpperCase()})
              </label>
              <input
                type="text"
                value={form.translations[activeLocale].paymentInfo}
                onChange={(e) =>
                  setForm({
                    ...form,
                    translations: {
                      ...form.translations,
                      [activeLocale]: {
                        ...form.translations[activeLocale],
                        paymentInfo: e.target.value,
                      },
                    },
                  })
                }
                className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-zinc-300">
                Política de Cancelamento ({activeLocale.toUpperCase()})
              </label>
              <input
                type="text"
                value={form.translations[activeLocale].cancellationPolicy}
                onChange={(e) =>
                  setForm({
                    ...form,
                    translations: {
                      ...form.translations,
                      [activeLocale]: {
                        ...form.translations[activeLocale],
                        cancellationPolicy: e.target.value,
                      },
                    },
                  })
                }
                className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3 py-2 text-xs text-white"
              />
            </div>
          </div>
        </div>

        {error && <p className="text-xs text-rose-400">{error}</p>}

        {saved && (
          <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4" />
            <span>Configurações guardadas com sucesso!</span>
          </div>
        )}

        <div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-amber-300 px-5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-200 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            <span>
              {saving ? "A guardar..." : "Guardar Configurações"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
