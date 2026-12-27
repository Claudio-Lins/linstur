"use client";

// components/public/BookingForm.tsx

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { signIn, useSession } from "@/lib/auth-client";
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
  tourTitle: string;
  whatsappNumber: string;
  tiers: PricingTierOption[];
  locale: SupportedLocale;
  currency: SupportedCurrency;
  dict: UiDictionary;
}

export function BookingForm({
  tourId,
  tourTitle,
  whatsappNumber,
  tiers,
  locale,
  currency,
  dict,
}: BookingFormProps) {
  const { data: session } = useSession();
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

  const effectiveName = customerName || session?.user?.name || "";
  const effectiveEmail = customerEmail || session?.user?.email || "";

  async function handleGoogleAutofill(): Promise<void> {
    await signIn.social({
      provider: "google",
      callbackURL: window.location.pathname,
    });
  }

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
          customerName: effectiveName,
          customerEmail: effectiveEmail,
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
      <div className="rounded-2xl border border-success-border bg-success-soft-bg p-4 text-sm text-success">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
          <p>{dict.bookingSuccess}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {session?.user ? (
        <div className="flex items-center justify-between rounded-xl border border-success-border bg-success-soft-bg px-3 py-2 text-xs text-success">
          <span>
            {dict.signedInAs} <strong>{session.user.name}</strong>
          </span>
          <Link
            href="/minhas-reservas"
            className="font-medium text-accent underline-offset-2 hover:underline"
          >
            {dict.myBookings}
          </Link>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleGoogleAutofill}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-surface-border bg-surface-soft px-3 py-2 text-xs font-medium text-foreground/90 transition hover:bg-surface-hover"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.9 3.4 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
            />
          </svg>
          <span>{dict.continueWithGoogle}</span>
        </button>
      )}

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
          <label className="mb-1 block text-xs text-foreground/70">
            {dict.bookingTier}
          </label>
          <select
            value={pricingTierId}
            onChange={(e) => setPricingTierId(e.target.value)}
            className="w-full rounded-xl border border-surface-border bg-input px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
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
          <label className="mb-1 block text-xs text-foreground/70">
            {dict.bookingName}
          </label>
          <input
            type="text"
            required
            minLength={2}
            value={effectiveName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-xl border border-surface-border bg-surface-soft px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-foreground/70">
            {dict.bookingEmail}
          </label>
          <input
            type="email"
            required
            value={effectiveEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className="w-full rounded-xl border border-surface-border bg-surface-soft px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs text-foreground/70">
            {dict.bookingPhone}
          </label>
          <input
            type="tel"
            required
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="w-full rounded-xl border border-surface-border bg-surface-soft px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-foreground/70">
            {dict.bookingDate}
          </label>
          <input
            type="date"
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full rounded-xl border border-surface-border bg-surface-soft px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-foreground/70">
            {dict.bookingGuests}
          </label>
          <input
            type="number"
            min={1}
            max={30}
            required
            value={guestsCount}
            onChange={(e) => setGuestsCount(Number(e.target.value))}
            className="w-full rounded-xl border border-surface-border bg-surface-soft px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs text-foreground/70">
          {dict.bookingNotes}
        </label>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-xl border border-surface-border bg-surface-soft px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
        />
      </div>

      {status === "error" && (
        <p className="text-xs text-danger">{dict.bookingError}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition hover:opacity-90 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>
          {status === "submitting" ? dict.bookingSending : dict.bookingSubmit}
        </span>
      </button>

      {whatsappNumber.replace(/\D/g, "") && (
        <a
          href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
            `${dict.whatsappTourMessagePrefix} ${tourTitle}`,
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-success-border bg-success-soft-bg px-4 py-2.5 text-xs font-semibold text-success transition hover:bg-success-soft-bg"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{dict.whatsappCta}</span>
        </a>
      )}
    </form>
  );
}
