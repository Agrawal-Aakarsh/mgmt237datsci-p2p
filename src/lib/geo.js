/** Haversine distance in meters between two WGS84 points */
export function haversineMeters(a, b) {
  const R = 6371000
  const φ1 = (a.lat * Math.PI) / 180
  const φ2 = (b.lat * Math.PI) / 180
  const Δφ = ((b.lat - a.lat) * Math.PI) / 180
  const Δλ = ((b.lng - a.lng) * Math.PI) / 180

  const x =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2)

  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))
}

/** Centroid of lat/lng points */
export function centroid(points) {
  if (points.length === 0) return { lat: 0, lng: 0 }
  const sum = points.reduce(
    (acc, p) => ({ lat: acc.lat + p.lat, lng: acc.lng + p.lng }),
    { lat: 0, lng: 0 },
  )
  return {
    lat: sum.lat / points.length,
    lng: sum.lng / points.length,
  }
}

/** Label of point whose origin is closest to `target` */
export function nearestOriginLabel(target, membersWithOrigin) {
  let best = membersWithOrigin[0]
  let bestD = Infinity
  for (const m of membersWithOrigin) {
    const d = haversineMeters(target, m.origin)
    if (d < bestD) {
      bestD = d
      best = m
    }
  }
  return best.originLabel
}
