import { UserPlus } from 'lucide-react'
import {
  DESTINATION_GROUPS,
  NAMES,
  ORIGINS,
  SHIFT_END_TIMES,
} from '../data/options.js'

export function QueueForm({ draft, setDraft, onAdd }) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4 shadow-xl shadow-black/30 ring-1 ring-zinc-800/80">
      <h2 className="mb-3 text-sm font-medium text-zinc-300">
        Add to transit queue
      </h2>
      <div className="grid gap-3">
        <label className="grid gap-1 text-left">
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Name
          </span>
          <select
            className="min-h-11 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
            value={draft.name}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
          >
            {NAMES.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-left">
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Leaving from
          </span>
          <select
            className="min-h-11 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
            value={draft.leavingFromKey}
            onChange={(e) =>
              setDraft((d) => ({ ...d, leavingFromKey: e.target.value }))
            }
          >
            {ORIGINS.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-left">
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Destination
          </span>
          <select
            className="min-h-11 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
            value={draft.destinationKey}
            onChange={(e) =>
              setDraft((d) => ({ ...d, destinationKey: e.target.value }))
            }
          >
            {DESTINATION_GROUPS.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {g.options.map((o) => (
                  <option key={o.key} value={o.key}>
                    {o.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-left">
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Shift end time
          </span>
          <select
            className="min-h-11 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20"
            value={String(draft.shiftEndMinutes)}
            onChange={(e) => {
              const minutes = Number(e.target.value)
              const opt = SHIFT_END_TIMES.find((t) => t.minutes === minutes)
              setDraft((d) => ({
                ...d,
                shiftEndMinutes: minutes,
                shiftEndLabel: opt?.label ?? d.shiftEndLabel,
              }))
            }}
          >
            {SHIFT_END_TIMES.map((t) => (
              <option key={t.label} value={t.minutes}>
                {t.label}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={onAdd}
          className="mt-1 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-500 active:scale-[0.99]"
        >
          <UserPlus className="h-4 w-4" aria-hidden />
          Add to queue
        </button>
      </div>
    </section>
  )
}
