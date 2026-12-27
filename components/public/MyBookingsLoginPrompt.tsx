"use client";

// components/public/MyBookingsLoginPrompt.tsx

import { signIn } from "@/lib/auth-client";

export function MyBookingsLoginPrompt({ label }: { label: string }) {
  async function handleLogin(): Promise<void> {
    await signIn.social({
      provider: "google",
      callbackURL: "/minhas-reservas",
    });
  }

  return (
    <button
      type="button"
      onClick={handleLogin}
      className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition hover:opacity-85"
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#EA4335"
          d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.9 3.4 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}
