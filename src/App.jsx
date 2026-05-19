import { useCallback, useMemo, useState } from 'react'
import { CalculateButton } from './components/CalculateButton.jsx'
import { Header } from './components/Header.jsx'
import { ProcessingView } from './components/ProcessingView.jsx'
import { QueueForm } from './components/QueueForm.jsx'
import { QueueList } from './components/QueueList.jsx'
import { ResultsView } from './components/ResultsView.jsx'
import { LOCATIONS } from './data/locations.js'
import {
  DESTINATION_GROUPS,
  NAMES,
  ORIGINS,
  SHIFT_END_TIMES,
} from './data/options.js'
import { APP_SHELL_CLASS } from './layoutClasses.js'

const firstDestKey = DESTINATION_GROUPS[0].options[0].key

function createDraft() {
  return {
    name: NAMES[0],
    leavingFromKey: ORIGINS[0].key,
    destinationKey: firstDestKey,
    shiftEndMinutes: SHIFT_END_TIMES[0].minutes,
    shiftEndLabel: SHIFT_END_TIMES[0].label,
  }
}

export default function App() {
  const [step, setStep] = useState('input')
  const [queue, setQueue] = useState([])
  const [groups, setGroups] = useState([])
  const [activeGroupId, setActiveGroupId] = useState(null)
  const [draft, setDraft] = useState(createDraft)

  const handleAdd = () => {
    const id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now())
    const origin = LOCATIONS[draft.leavingFromKey]
    const dest = LOCATIONS[draft.destinationKey]
    setQueue((q) => [
      ...q,
      {
        id,
        name: draft.name,
        leavingFromKey: draft.leavingFromKey,
        leavingFromLabel: origin.label,
        destinationKey: draft.destinationKey,
        destinationLabel: dest.label,
        shiftEndMinutes: draft.shiftEndMinutes,
        shiftEndLabel: draft.shiftEndLabel,
      },
    ])
  }

  const handleRemove = (id) => {
    setQueue((q) => q.filter((x) => x.id !== id))
  }

  const handleCalculate = () => {
    setStep('processing')
  }

  const handleProcessingComplete = useCallback((nextGroups) => {
    setGroups(nextGroups)
    setActiveGroupId(nextGroups[0]?.id ?? null)
    setStep('results')
  }, [])

  const handleEditQueue = () => {
    setStep('input')
  }

  const handleRecalculate = () => {
    setStep('processing')
  }

  const queueForAlgo = useMemo(
    () =>
      queue.map(
        ({
          id,
          name,
          leavingFromKey,
          destinationKey,
          shiftEndMinutes,
          shiftEndLabel,
        }) => ({
          id,
          name,
          leavingFromKey,
          destinationKey,
          shiftEndMinutes,
          shiftEndLabel,
        }),
      ),
    [queue],
  )

  return (
    <div className="min-h-dvh bg-zinc-950">
      <Header step={step} />
      <main className={`${APP_SHELL_CLASS} pt-6 pb-12`}>
        {step === 'input' && (
          <div className="flex flex-col gap-5 lg:grid lg:grid-cols-2 lg:gap-x-10 lg:gap-y-6 lg:items-start">
            <QueueForm draft={draft} setDraft={setDraft} onAdd={handleAdd} />
            <div className="min-w-0">
              <h2 className="mb-2 text-sm font-medium text-zinc-400">
                Transit queue ({queue.length})
              </h2>
              <QueueList queue={queue} onRemove={handleRemove} />
            </div>
            <div className="lg:col-span-2">
              <CalculateButton
                disabled={queue.length === 0}
                onClick={handleCalculate}
              />
            </div>
          </div>
        )}

        {step === 'processing' && (
          <ProcessingView
            queue={queueForAlgo}
            onComplete={handleProcessingComplete}
          />
        )}

        {step === 'results' && groups.length > 0 && (
          <ResultsView
            groups={groups}
            activeGroupId={activeGroupId}
            onSelectGroup={setActiveGroupId}
            onEditQueue={handleEditQueue}
            onRecalculate={handleRecalculate}
          />
        )}
      </main>
    </div>
  )
}
