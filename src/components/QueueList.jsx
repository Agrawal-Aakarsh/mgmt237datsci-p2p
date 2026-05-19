import { Clock, MapPin, Trash2, Train } from 'lucide-react'

export function QueueList({ queue, onRemove }) {
  if (queue.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/40 px-4 py-8 text-center">
        <p className="text-sm text-zinc-500">
          No one in the transit queue yet. Add teammates who need a walking pool
          after close.
        </p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {queue.map((q) => (
        <li
          key={q.id}
          className="flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="text-left">
            <p className="font-medium text-zinc-100">{q.name}</p>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden />
                {q.leavingFromLabel}
              </span>
              <span className="inline-flex items-center gap-1">
                <Train className="h-3.5 w-3.5 text-zinc-500" aria-hidden />
                {q.destinationLabel}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-zinc-500" aria-hidden />
                {q.shiftEndLabel}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onRemove(q.id)}
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 text-xs font-medium text-zinc-400 hover:border-red-900/60 hover:bg-red-950/40 hover:text-red-300"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden />
            Remove
          </button>
        </li>
      ))}
    </ul>
  )
}
