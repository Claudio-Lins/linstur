"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import type { UiDictionary } from "@/lib/i18n/dictionary";
import type { SupportedLocale } from "@/lib/translations";
import type { SupportedCurrency } from "@/lib/services/currency";

export interface PricingTierOption {
  id: string;
  label: string;
  maxGuests: number;
  formattedPrice: string;
}

interface BookingFormProps {
  tourId: string;
  tiers: PricingTierOption[];
  locale: SupportedLocale;
  currency: SupportedCurrency;
  dict: UiDictionary;
}

export function BookingForm({
  tourId,
  tiers,
  locale,
  currency,
  dict,
}: BookingFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [guestsCount, setGuestsCount] = useState(2);
  const [pricingTierId, setPricingTierId] = useState(tiers[0]?.id ?? "");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tourId,
          pricingTierId: pricingTierId || null,
          customerName,
          customerEmail,
          customerPhone,
          preferredDate,
          guestsCount,
          locale,
          currency,
          notes: notes || null,
          website,
        }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setCustomerName("");
      setCustomerEmail("");
      setCustomerPhone("");
      setPreferredDate("");
      setNotes("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <p>{dict.bookingSuccess}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Honeypot invisível */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {tiers.length > 0 && (
        <div>
          <label className="mb-1 block text-xs text-white/70">
            {dict.bookingTier}
          </label>
          <select
            value={pricingTierId}
            onChange={(e) => setPricingTierId(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-zinc-900/90 px-3 py-2 text-sm text-white outline-none focus:border-amber-300"
          >
            {tiers.map((tier) => (
              <option key={tier.id} value={tier.id}>
                {tier.label} — {tier.formattedPrice}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-white/70">
            {dict.bookingName}
          </label>
          <input
            type="text"
            required
            minLength={2}
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-amber-300"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-white/70">
            {dict.bookingEmail}
          </label>
          <input
            type="email"
            required
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-amber-300"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs text-white/70">
            {dict.bookingPhone}
          </label>
          <input
            type="tel"
            required
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-amber-300"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-white/70">
            {dict.bookingDate}
          </label>
          <input
            type="date"
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-amber-300"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-white/70">
            {dict.bookingGuests}
          </label>
          <input
            type="number"
            min={1}
            max={30}
            required
            value={guestsCount}
            onChange={(e) => setGuestsCount(Number(e.target.value))}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-amber-300"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs text-white/70">
          {dict.bookingNotes}
        </label>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-amber-300"
        />
      </div>

      {status === "error" && (
        <p className="text-xs text-rose-400">{dict.bookingError}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-300 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-200 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>
          {status === "submitting" ? dict.bookingSending : dict.bookingSubmit}
        </span>
      </button>
    </form>
  );
}
