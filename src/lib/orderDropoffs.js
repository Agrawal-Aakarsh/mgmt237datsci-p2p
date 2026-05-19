import { haversineMeters } from './geo.js'

/**
 * @param {{ lat: number; lng: number }} meetingPoint
 * @param {Array<{ name: string; destinationKey: string; destinationLabel: string; destination: { lat: number; lng: number } }>} members
 */
export function orderDropoffs(meetingPoint, members) {
  /** @type {Map<string, { key: string; label: string; lat: number; lng: number; passengers: string[] }>} */
  const byDest = new Map()

  for (const m of members) {
    const k = m.destinationKey
    if (!byDest.has(k)) {
      byDest.set(k, {
        key: k,
        label: m.destinationLabel,
        lat: m.destination.lat,
        lng: m.destination.lng,
        passengers: [],
      })
    }
    byDest.get(k).passengers.push(m.name)
  }

  const stops = [...byDest.values()]
  /** @type {typeof stops} */
  const ordered = []
  let current = meetingPoint
  const remaining = new Set(stops.map((s) => s.key))

  while (remaining.size > 0) {
    let best = null
    let bestD = Infinity
    for (const key of remaining) {
      const s = stops.find((x) => x.key === key)
      const d = haversineMeters(current, { lat: s.lat, lng: s.lng })
      if (d < bestD) {
        bestD = d
        best = s
      }
    }
    ordered.push(best)
    remaining.delete(best.key)
    current = { lat: best.lat, lng: best.lng }
  }

  return ordered
}
