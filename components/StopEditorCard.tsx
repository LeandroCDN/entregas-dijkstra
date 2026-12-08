"use client";

import type { Stop } from "@/lib/types";

interface Props {
  stop: Stop;
  onDelete: (id: string) => void;
  onTogglePriority: (id: string) => void;
  onNotesChange: (id: string, notes: string) => void;
  onCollectPaymentChange: (id: string, collectPayment: boolean) => void;
  onChargeAmountChange: (id: string, amount: number | null) => void;
}

export default function StopEditorCard({
  stop,
  onDelete,
  onTogglePriority,
  onNotesChange,
  onCollectPaymentChange,
  onChargeAmountChange,
}: Props) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <p className="flex-1 text-sm font-medium text-slate-800">
          {stop.address}
        </p>
        <button
          type="button"
          onClick={() => onTogglePriority(stop.id)}
          aria-label="Marcar como prioridad (ir primero)"
          className={`shrink-0 rounded-md border px-2 py-1 text-xs font-semibold ${
            stop.priority
              ? "border-amber-400 bg-amber-100 text-amber-700"
              : "border-slate-200 text-slate-400 hover:bg-slate-50"
          }`}
        >
          ★ Prioridad
        </button>
      </div>
      <input
        type="text"
        value={stop.notes}
        onChange={(e) => onNotesChange(stop.id, e.target.value)}
        placeholder="Que entregar / notas (producto, timbre, piso...)"
        className="mt-2 w-full rounded-md border border-slate-200 px-2 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
      />
      <label className="mt-2 flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-slate-700">Cobrar</span>
        <input
          type="checkbox"
          checked={stop.collectPayment}
          onChange={(e) => onCollectPaymentChange(stop.id, e.target.checked)}
          className="h-5 w-5 accent-green-600"
        />
      </label>
      {stop.collectPayment && (
        <input
          type="number"
          inputMode="decimal"
          min={0}
          value={stop.chargeAmount ?? ""}
          onChange={(e) =>
            onChargeAmountChange(
              stop.id,
              e.target.value === "" ? null : Number(e.target.value)
            )
          }
          placeholder="Monto a cobrar"
          className="mt-2 w-full rounded-md border border-green-200 px-2 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
        />
      )}
      <button
        type="button"
        onClick={() => onDelete(stop.id)}
        className="mt-2 text-xs font-medium text-red-600 hover:underline"
      >
        Eliminar parada
      </button>
    </div>
  );
}
