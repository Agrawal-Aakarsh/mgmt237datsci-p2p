import { Shield } from 'lucide-react'
import { APP_SHELL_CLASS } from '../layoutClasses.js'

const steps = [
  { key: 'input', label: 'Queue' },
  { key: 'processing', label: 'Analyze' },
  { key: 'results', label: 'Routes' },
]

export function Header({ step }) {
  const idx = steps.findIndex((s) => s.key === step)

  return (
    <header className="border-b border-zinc-800 bg-zinc-950/90 py-4 backdrop-blur-sm">
      <div
        className={`flex items-center justify-between gap-3 ${APP_SHELL_CLASS}`}
      >
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 ring-1 ring-emerald-500/40">
            <Shield className="h-5 w-5 text-emerald-400" aria-hidden />
          </div>
          <div className="text-left">
            <h1 className="text-lg font-semibold tracking-tight text-zinc-50">
              SafeShift
            </h1>
            <p className="text-xs text-zinc-500">
              Late-night walking pools · Mission & East Bay
            </p>
          </div>
        </div>
        <nav
          className="flex shrink-0 gap-1 rounded-full bg-zinc-900 p-1 ring-1 ring-zinc-800"
          aria-label="Progress"
        >
          {steps.map((s, i) => (
            <span
              key={s.key}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                i <= idx
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'text-zinc-500'
              }`}
            >
              {s.label}
            </span>
          ))}
        </nav>
      </div>
    </header>
  )
}
