"use client";

// components/public/GoogleUserMenu.tsx

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, UserCheck } from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";

interface GoogleUserMenuProps {
  myBookingsLabel: string;
  signOutLabel: string;
}

export function GoogleUserMenu({
  myBookingsLabel,
  signOutLabel,
}: GoogleUserMenuProps) {
  const { data: session } = useSession();
  const router = useRouter();

  async function handleSignOut(): Promise<void> {
    await signOut();
    router.refresh();
  }

  return (
    <div className="flex items-center gap-1.5">
      <Link
        href="/minhas-reservas"
        className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-surface px-3 py-1.5 text-xs text-foreground/90 backdrop-blur-md transition hover:border-surface-border-strong hover:bg-surface-hover"
      >
        <UserCheck className="h-3.5 w-3.5 text-accent" />
        <span>
          {session?.user?.name
            ? `${myBookingsLabel} (${session.user.name.split(" ")[0]})`
            : myBookingsLabel}
        </span>
      </Link>

      {session?.user && (
        <button
          type="button"
          onClick={handleSignOut}
          title={signOutLabel}
          aria-label={signOutLabel}
          className="cursor-pointer rounded-full border border-surface-border bg-surface-soft p-1.5 text-foreground/70 backdrop-blur-md transition hover:bg-surface-hover hover:text-foreground"
        >
          <LogOut className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
