"use client";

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
        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white/90 backdrop-blur-md transition hover:border-white/35 hover:bg-white/20"
      >
        <UserCheck className="h-3.5 w-3.5 text-amber-300" />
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
          className="cursor-pointer rounded-full border border-white/15 bg-white/5 p-1.5 text-white/70 backdrop-blur-md transition hover:bg-white/15 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
