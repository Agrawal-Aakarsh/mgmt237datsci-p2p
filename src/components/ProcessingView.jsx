import { Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { groupTransitPools } from '../lib/groupTransitPools.js'

export function ProcessingView({ queue, onComplete }) {
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function run() {
      try {
        const [, groups] = await Promise.all([
          new Promise((r) => setTimeout(r, 3000)),
          Promise.resolve().then(() => groupTransitPools(queue)),
        ])
        if (!cancelled) onComplete(groups)
      } catch (e) {
        if (!cancelled) setError(String(e?.message ?? e))
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [queue, onComplete])

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-12 text-center">
      <Loader2
        className="h-12 w-12 animate-spin text-emerald-400"
        aria-hidden
      />
      <p className="mx-auto max-w-md text-sm leading-relaxed text-zinc-400 lg:max-w-xl xl:max-w-2xl xl:text-base">
        Analyzing municipal safety datasets, grouping users by proximity, and
        generating multi-stop routes...
      </p>
      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
