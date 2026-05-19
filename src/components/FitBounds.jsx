import L from 'leaflet'
import { useEffect } from 'react'
import { useMap } from 'react-leaflet'

/**
 * @param {number[][]} boundsLatLng — [[lat, lng], ...]
 */
export function FitBounds({ boundsLatLng }) {
  const map = useMap()

  useEffect(() => {
    if (!boundsLatLng?.length) return
    if (boundsLatLng.length === 1) {
      const [lat, lng] = boundsLatLng[0]
      map.setView([lat, lng], 14)
      return
    }
    const b = L.latLngBounds(boundsLatLng)
    map.fitBounds(b, { padding: [48, 48], maxZoom: 13 })
  }, [map, boundsLatLng])

  return null
}
