import { CheckCircle2 } from 'lucide-react'
import { GroupDetails } from './GroupDetails.jsx'
import { GroupMap } from './GroupMap.jsx'
import { GroupTabs } from './GroupTabs.jsx'

export function ResultsView({
  groups,
  activeGroupId,
  onSelectGroup,
  onEditQueue,
  onRecalculate,
}) {
  const resolvedId = activeGroupId ?? groups[0]?.id
  const active = groups.find((g) => g.id === resolvedId) ?? groups[0]

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-3 rounded-2xl border border-emerald-900/40 bg-emerald-950/35 px-4 py-3 ring-1 ring-emerald-800/30 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400 lg:mt-0"
            aria-hidden
          />
          <div className="text-left">
            <p className="font-semibold text-emerald-100">
              Optimized walking pool formed!
            </p>
            <p className="mt-1 text-sm text-emerald-200/70">
              Everyone meets after the last shift in the pool ends. Switch pools
              to view routes and drop-off order.
            </p>
          </div>
        </div>
        <div className="hidden shrink-0 lg:block lg:max-w-[min(100%,28rem)]">
          <GroupTabs
            groups={groups}
            activeGroupId={resolvedId}
            onSelect={onSelectGroup}
          />
        </div>
      </div>

      <div className="lg:hidden">
        <GroupTabs
          groups={groups}
          activeGroupId={resolvedId}
          onSelect={onSelectGroup}
        />
      </div>

      {active && (
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-start lg:gap-8 xl:grid-cols-[minmax(340px,440px)_minmax(0,1fr)] xl:gap-10">
          <div className="flex min-w-0 flex-col gap-5">
            <GroupDetails group={active} />
          </div>
          <div className="min-w-0 lg:sticky lg:top-6 lg:self-start">
            <GroupMap group={active} />
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={onEditQueue}
          className="min-h-11 flex-1 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-800"
        >
          Add more people
        </button>
        <button
          type="button"
          onClick={onRecalculate}
          className="min-h-11 flex-1 rounded-xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-white"
        >
          Recalculate
        </button>
      </div>
    </div>
  )
}
