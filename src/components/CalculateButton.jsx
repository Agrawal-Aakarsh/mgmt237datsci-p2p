import { Route } from 'lucide-react'

export function CalculateButton({ disabled, onClick }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="flex w-full min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3 text-base font-semibold text-zinc-950 shadow-lg shadow-emerald-900/40 transition hover:from-emerald-400 hover:to-teal-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none active:scale-[0.99]"
    >
      <Route className="h-5 w-5" aria-hidden />
      Calculate safest groupings &amp; routes
    </button>
  )
}
