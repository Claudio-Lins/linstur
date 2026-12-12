"use client";

import { useRouter } from "next/navigation";

export interface AdminInquiryItem {
  id: string;
  tourTitle: string;
  tierLabel: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  preferredDate: string;
  guestsCount: number;
  locale: string;
  currency: string;
  notes: string | null;
  status: "NEW" | "CONTACTED" | "CONFIRMED" | "ARCHIVED";
  createdAt: string;
}

const STATUS_BADGE: Record<AdminInquiryItem["status"], string> = {
  NEW: "bg-amber-300/20 text-amber-300",
  CONTACTED: "bg-sky-500/20 text-sky-300",
  CONFIRMED: "bg-emerald-500/20 text-emerald-300",
  ARCHIVED: "bg-zinc-700 text-zinc-300",
};

export function InquiriesManager({
  initialInquiries,
}: {
  initialInquiries: AdminInquiryItem[];
}) {
  const router = useRouter();

  async function updateStatus(
    id: string,
    status: AdminInquiryItem["status"],
  ): Promise<void> {
    await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Solicitações de Reserva
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Leads recebidos pelos formulários de passeio.
        </p>
      </div>

      {initialInquiries.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-zinc-400">
          Nenhuma solicitação recebida ainda.
        </div>
      ) : (
        <div className="space-y-3">
          {initialInquiries.map((inq) => (
            <div
              key={inq.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-semibold text-white">
                      {inq.customerName}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${STATUS_BADGE[inq.status]}`}
                    >
                      {inq.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-amber-300">
                    {inq.tourTitle}
                    {inq.tierLabel ? ` · ${inq.tierLabel}` : ""}
                  </p>
                  <p className="mt-2 text-xs text-zinc-300">
                    {inq.customerEmail} · {inq.customerPhone}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Data: {inq.preferredDate} · {inq.guestsCount} pax ·{" "}
                    {inq.locale.toUpperCase()}/{inq.currency}
                  </p>
                  {inq.notes && (
                    <p className="mt-2 rounded-lg bg-black/30 p-2.5 text-xs text-zinc-300">
                      {inq.notes}
                    </p>
                  )}
                </div>

                <div>
                  <select
                    value={inq.status}
                    onChange={(e) =>
                      updateStatus(
                        inq.id,
                        e.target.value as AdminInquiryItem["status"],
                      )
                    }
                    className="rounded-xl border border-white/15 bg-zinc-900 px-3 py-1.5 text-xs text-white"
                  >
                    <option value="NEW">NEW</option>
                    <option value="CONTACTED">CONTACTED</option>
                    <option value="CONFIRMED">CONFIRMED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
