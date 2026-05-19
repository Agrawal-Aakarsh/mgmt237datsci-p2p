export function GroupTabs({ groups, activeGroupId, onSelect, className = '' }) {
  return (
    <div
      className={`-mx-1 overflow-x-auto pb-1 lg:mx-0 lg:flex lg:flex-wrap lg:justify-end lg:overflow-visible lg:pb-0 ${className}`}
    >
      <div className="flex min-w-0 gap-2 px-1">
        {groups.map((g, i) => {
          const active = g.id === activeGroupId
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => onSelect(g.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? 'bg-emerald-500 text-zinc-950'
                  : 'bg-zinc-800 text-zinc-300 ring-1 ring-zinc-700 hover:bg-zinc-800/90'
              }`}
            >
              Pool {i + 1}
              {g.soloWarning && (
                <span className="ml-1 text-xs opacity-80">solo</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
