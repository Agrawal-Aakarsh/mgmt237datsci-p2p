import { AlertTriangle, ChevronRight, Clock, MapPin, Users } from 'lucide-react'
import { LOCATIONS } from '../data/locations.js'

export function GroupDetails({ group }) {
  const dropHasEastBay = group.dropoffs.some(
    (d) => LOCATIONS[d.key]?.region === 'east_bay',
  )

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4 ring-1 ring-zinc-800/80">
      {group.soloWarning && (
        <div className="flex gap-2 rounded-xl border border-amber-900/50 bg-amber-950/40 px-3 py-2 text-xs text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p>
            Solo pool — consider adjusting shift end times so coworkers can walk
            together. Waiting spreads are capped at 15 minutes when grouping.
          </p>
        </div>
      )}

      <div className="grid gap-3 text-left text-sm">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Meeting point
            </p>
            <p className="font-medium text-zinc-100">{group.meetingPointLabel}</p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Leave together after
            </p>
            <p className="font-medium text-zinc-100">{group.meetingTimeLabel}</p>
            {group.waitSpreadMinutes > 0 && (
              <p className="mt-1 text-xs text-zinc-400">
                Earliest shift ends {group.earliestShiftLabel}; latest{' '}
                {group.meetingTimeLabel}. Max wait spread:{' '}
                <span className="text-amber-200/90">
                  {group.waitSpreadMinutes} min
                </span>{' '}
                (nobody leaves before their shift ends).
              </p>
            )}
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-zinc-500">
          <Users className="h-3.5 w-3.5" aria-hidden />
          Pool members
        </div>
        <ul className="flex flex-col gap-2">
          {group.members.map((m) => (
            <li
              key={m.id}
              className="flex flex-col rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-left text-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="font-medium text-zinc-100">{m.name}</span>
              <span className="text-xs text-zinc-500">
                {m.leavingFromLabel} → {m.destinationLabel} · {m.shiftEndLabel}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="mb-2 text-xs font-medium uppercase tracking-wide text-zinc-500">
          Suggested drop-off order
        </div>
        <ol className="flex flex-col gap-2">
          {group.dropoffs.map((d, i) => (
            <li
              key={d.key}
              className="flex items-start gap-2 rounded-lg border border-zinc-800 bg-zinc-950/50 px-3 py-2 text-left text-sm"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300 ring-1 ring-emerald-500/40">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-zinc-100">{d.label}</p>
                <p className="text-xs text-zinc-500">
                  {d.passengers.join(', ')}
                </p>
              </div>
              <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-zinc-600" />
            </li>
          ))}
        </ol>
      </div>

      {dropHasEastBay && (
        <p className="rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-2 text-xs text-zinc-400">
          <span className="font-medium text-zinc-300">Transit note: </span>
          Lines on the map are straight segments for sequencing stops — take
          BART or preferred transit across the bay where applicable.
        </p>
      )}
    </div>
  )
}
