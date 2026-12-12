"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Star } from "lucide-react";
import type { UiDictionary } from "@/lib/i18n/dictionary";
import type { SupportedLocale } from "@/lib/translations";

interface TestimonialFormProps {
  tourId: string;
  locale: SupportedLocale;
  dict: UiDictionary;
}

export function TestimonialForm({
  tourId,
  locale,
  dict,
}: TestimonialFormProps) {
  const [authorName, setAuthorName] = useState("");
  const [authorCity, setAuthorCity] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tourId,
          authorName,
          authorCity: authorCity || null,
          rating,
          comment,
          locale,
          website,
        }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setAuthorName("");
      setAuthorCity("");
      setComment("");
      setRating(5);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <p>{dict.reviewSuccess}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-white/80">
        {dict.leaveReviewTitle}
      </h4>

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

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <input
          type="text"
          required
          minLength={2}
          placeholder={dict.reviewName}
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          className="w-full rounded-lg border border-white/15 bg-zinc-900/70 px-3 py-2 text-xs text-white outline-none focus:border-amber-300"
        />
        <input
          type="text"
          placeholder={dict.reviewCity}
          value={authorCity}
          onChange={(e) => setAuthorCity(e.target.value)}
          className="w-full rounded-lg border border-white/15 bg-zinc-900/70 px-3 py-2 text-xs text-white outline-none focus:border-amber-300"
        />
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-white/70">{dict.reviewRating}:</span>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              className="cursor-pointer p-0.5"
              aria-label={`${value} stars`}
            >
              <Star
                className={`h-4 w-4 ${
                  value <= rating
                    ? "fill-amber-300 text-amber-300"
                    : "text-white/25"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <textarea
        required
        minLength={10}
        rows={3}
        placeholder={dict.reviewComment}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full rounded-lg border border-white/15 bg-zinc-900/70 px-3 py-2 text-xs text-white outline-none focus:border-amber-300"
      />

      {status === "error" && (
        <p className="text-xs text-rose-400">{dict.reviewError}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full cursor-pointer rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/20 disabled:opacity-60"
      >
        {dict.reviewSubmit}
      </button>
    </form>
  );
}
