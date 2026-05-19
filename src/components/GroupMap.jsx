import L from 'leaflet'
import { MapContainer, Marker, Polyline, TileLayer } from 'react-leaflet'
import { FitBounds } from './FitBounds.jsx'

const SF_CENTER = [37.764, -122.42]

function meetIcon() {
  return L.divIcon({
    className: 'safeshift-marker-wrap',
    html: `<div style="padding:4px 10px;border-radius:9999px;background:#10b981;color:#052e16;font-weight:700;font-size:11px;font-family:system-ui;box-shadow:0 4px 14px rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.2)">Meet</div>`,
    iconSize: [56, 28],
    iconAnchor: [28, 28],
  })
}

function stopIcon(order) {
  return L.divIcon({
    className: 'safeshift-marker-wrap',
    html: `<div style="display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:9999px;background:#27272a;color:#fafafa;font-weight:700;font-size:12px;font-family:system-ui;border:2px solid #10b981;box-shadow:0 4px 14px rgba(0,0,0,.45)">${order}</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  })
}

export function GroupMap({ group }) {
  const meet = group.meetingPoint
  const positions = group.routeCoords.map(([lat, lng]) => [lat, lng])
  const boundsLatLng = [...positions]

  return (
    <div className="overflow-hidden rounded-xl ring-1 ring-zinc-800">
      <MapContainer
        key={group.id}
        center={SF_CENTER}
        zoom={14}
        className="z-0 h-[min(52vh,520px)] w-full sm:h-[min(56vh,560px)] lg:h-[min(68vh,720px)] xl:h-[min(72vh,780px)]"
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds boundsLatLng={boundsLatLng} />
        <Marker position={[meet.lat, meet.lng]} icon={meetIcon()} />
        {group.dropoffs.map((d, i) => (
          <Marker
            key={d.key}
            position={[d.lat, d.lng]}
            icon={stopIcon(i + 1)}
          />
        ))}
        <Polyline positions={positions} pathOptions={{ color: '#10b981', weight: 4 }} />
      </MapContainer>
    </div>
  )
}
