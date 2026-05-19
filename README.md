# SafeShift

P2P walking and transit carpool orchestrator for late-night hospitality workers (Mission District origins, SF + East Bay destinations).

## Stack

- React (Vite)
- Tailwind CSS v4
- Lucide React
- react-leaflet + Leaflet + OpenStreetMap tiles (**no API keys**)

## Scripts

```bash
npm install
npm run dev
npm run build
```

Open the dev server URL and add people to the queue, then **Calculate safest groupings & routes**. Pools use proximity of workplaces, shift-end spread caps, and destination regions; meeting time is the **latest** shift end in each pool.
