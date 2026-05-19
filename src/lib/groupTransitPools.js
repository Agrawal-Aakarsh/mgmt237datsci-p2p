import { LOCATIONS } from '../data/locations.js'
import { centroid, haversineMeters, nearestOriginLabel } from './geo.js'
import { orderDropoffs } from './orderDropoffs.js'

export const MAX_WAIT_SPREAD_MIN = 15
export const MAX_PAIR_ORIGIN_M = 400
export const MERGE_CENTROID_MAX_M = 500
export const CROSS_REGION_MAX_WAIT_SPREAD_MIN = 10
export const CROSS_REGION_DEST_MAX_M = 2000

function enrich(entry) {
  const origin = LOCATIONS[entry.leavingFromKey]
  const dest = LOCATIONS[entry.destinationKey]
  return {
    ...entry,
    origin: { lat: origin.lat, lng: origin.lng },
    originLabel: origin.label,
    destination: { lat: dest.lat, lng: dest.lng },
    destinationLabel: dest.label,
    destinationRegion: dest.region,
  }
}

function waitSpreadMinutes(members) {
  const mins = members.map((m) => m.shiftEndMinutes)
  return Math.max(...mins) - Math.min(...mins)
}

function destinationsCompatible(a, b) {
  if (a.destinationRegion === b.destinationRegion) return true
  return haversineMeters(a.destination, b.destination) <= CROSS_REGION_DEST_MAX_M
}

function groupDestinationsCompatible(members) {
  for (let i = 0; i < members.length; i++) {
    for (let j = i + 1; j < members.length; j++) {
      if (!destinationsCompatible(members[i], members[j])) return false
    }
  }
  return true
}

function hasMixedDestinationRegions(members) {
  const regions = new Set(members.map((m) => m.destinationRegion))
  return regions.has('sf') && regions.has('east_bay')
}

function originsPairwiseOk(members) {
  for (let i = 0; i < members.length; i++) {
    for (let j = i + 1; j < members.length; j++) {
      const a = members[i]
      const b = members[j]
      const sameVenue = a.leavingFromKey === b.leavingFromKey
      const close = haversineMeters(a.origin, b.origin) <= MAX_PAIR_ORIGIN_M
      if (!sameVenue && !close) return false
    }
  }
  return true
}

/** @param {ReturnType<typeof enrich>[]} members */
export function canPoolTogether(members) {
  if (members.length <= 1) return true
  const spread = waitSpreadMinutes(members)
  if (spread > MAX_WAIT_SPREAD_MIN) return false
  if (
    hasMixedDestinationRegions(members) &&
    spread > CROSS_REGION_MAX_WAIT_SPREAD_MIN
  )
    return false
  if (!groupDestinationsCompatible(members)) return false
  if (!originsPairwiseOk(members)) return false
  return true
}

function originCentroid(members) {
  return centroid(members.map((m) => m.origin))
}

/** @param {ReturnType<typeof enrich>[]} members */
function singletonRescue(clusters) {
  const result = clusters.map((c) => [...c])

  const soloIndices = result
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => c.length === 1)
    .map(({ i }) => i)

  for (const idx of soloIndices) {
    if (result[idx].length === 0) continue
    const p = result[idx][0]
    let bestTarget = -1
    let bestScore = Infinity

    for (let i = 0; i < result.length; i++) {
      if (i === idx || result[i].length === 0) continue
      const combined = [...result[i], p]
      if (!canPoolTogether(combined)) continue

      const oc = originCentroid(result[i])
      const d = haversineMeters(p.origin, oc)
      const preferLarger = result[i].length >= 2 ? 0 : 80
      const score = d + preferLarger
      if (score < bestScore) {
        bestScore = score
        bestTarget = i
      }
    }

    if (bestTarget >= 0) {
      result[bestTarget].push(p)
      result[idx] = []
    }
  }

  return result.filter((c) => c.length > 0)
}

/** @param {ReturnType<typeof enrich>[]} members */
function buildGroupOutput(id, members) {
  const times = members.map((m) => m.shiftEndMinutes)
  const meetingTimeMinutes = Math.max(...times)
  const earliestMinutes = Math.min(...times)
  const latestMember = members.find(
    (m) => m.shiftEndMinutes === meetingTimeMinutes,
  )
  const earliestMember = members.find(
    (m) => m.shiftEndMinutes === earliestMinutes,
  )

  const meetPt = centroid(members.map((m) => m.origin))
  const meetingPointLabel =
    members.length === 1
      ? members[0].originLabel
      : `Meet near ${nearestOriginLabel(meetPt, members)}`

  const dropoffs = orderDropoffs(meetPt, members)

  return {
    id,
    members: members.map((m) => ({
      id: m.id,
      name: m.name,
      leavingFromLabel: m.originLabel,
      destinationLabel: m.destinationLabel,
      shiftEndLabel: m.shiftEndLabel,
      shiftEndMinutes: m.shiftEndMinutes,
    })),
    meetingPoint: { lat: meetPt.lat, lng: meetPt.lng },
    meetingPointLabel,
    meetingTimeMinutes,
    meetingTimeLabel: latestMember.shiftEndLabel,
    waitSpreadMinutes: meetingTimeMinutes - earliestMinutes,
    earliestShiftLabel: earliestMember.shiftEndLabel,
    dropoffs,
    soloWarning: members.length === 1,
    routeCoords: [
      [meetPt.lat, meetPt.lng],
      ...dropoffs.map((d) => [d.lat, d.lng]),
    ],
  }
}

/**
 * @param {Array<{ id: string; name: string; leavingFromKey: string; destinationKey: string; shiftEndMinutes: number; shiftEndLabel: string }>} queue
 */
export function groupTransitPools(queue) {
  if (queue.length === 0) return []

  const enriched = queue.map(enrich)
  const sorted = [...enriched].sort((a, b) => {
    if (a.shiftEndMinutes !== b.shiftEndMinutes)
      return a.shiftEndMinutes - b.shiftEndMinutes
    if (a.destinationKey !== b.destinationKey)
      return a.destinationKey.localeCompare(b.destinationKey)
    return a.leavingFromKey.localeCompare(b.leavingFromKey)
  })

  /** @type {ReturnType<typeof enrich>[][]} */
  let clusters = []
  const assigned = new Set()

  for (let i = 0; i < sorted.length; i++) {
    const seed = sorted[i]
    if (assigned.has(seed.id)) continue

    const members = [seed]
    assigned.add(seed.id)

    for (let j = i + 1; j < sorted.length; j++) {
      const p = sorted[j]
      if (assigned.has(p.id)) continue
      const candidate = [...members, p]
      if (canPoolTogether(candidate)) {
        members.push(p)
        assigned.add(p.id)
      }
    }

    clusters.push(members)
  }

  let merged = true
  while (merged) {
    merged = false
    outer: for (let i = 0; i < clusters.length; i++) {
      for (let j = i + 1; j < clusters.length; j++) {
        const combined = [...clusters[i], ...clusters[j]]
        const c1 = originCentroid(clusters[i])
        const c2 = originCentroid(clusters[j])
        const centroidDist = haversineMeters(c1, c2)

        if (
          centroidDist <= MERGE_CENTROID_MAX_M &&
          canPoolTogether(combined)
        ) {
          clusters[i] = combined
          clusters.splice(j, 1)
          merged = true
          break outer
        }
      }
    }
  }

  clusters = singletonRescue(clusters)

  return clusters.map((members, idx) =>
    buildGroupOutput(`pool-${idx + 1}`, members),
  )
}
