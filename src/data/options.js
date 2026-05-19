import { DESTINATION_KEYS, LOCATIONS } from './locations.js'

/** @type {{ label: string; minutes: number }[]} */
export const SHIFT_END_TIMES = [
  { label: '10:30 PM', minutes: 22 * 60 + 30 },
  { label: '10:45 PM', minutes: 22 * 60 + 45 },
  { label: '11:00 PM', minutes: 23 * 60 },
  { label: '11:15 PM', minutes: 23 * 60 + 15 },
  { label: '11:30 PM', minutes: 23 * 60 + 30 },
  { label: '11:45 PM', minutes: 23 * 60 + 45 },
  { label: '12:00 AM', minutes: 24 * 60 },
  { label: '12:15 AM', minutes: 24 * 60 + 15 },
  { label: '12:30 AM', minutes: 24 * 60 + 30 },
]

export const NAMES = [
  'Alex',
  'Maria',
  'John',
  'Sam',
  'Jordan',
  'Riley',
  'Casey',
  'Taylor',
  'Priya',
  'Diego',
]

/** Keys matching origins in locations.js */
export const ORIGINS = [
  { key: 'taqueria_cancun', label: LOCATIONS.taqueria_cancun.label },
  { key: 'limon', label: LOCATIONS.limon.label },
  { key: 'zeitgeist', label: LOCATIONS.zeitgeist.label },
  { key: 'foreign_cinema', label: LOCATIONS.foreign_cinema.label },
  { key: 'lolo', label: LOCATIONS.lolo.label },
]

const sfDestKeys = DESTINATION_KEYS.filter((k) => LOCATIONS[k].region === 'sf')
const eastBayDestKeys = DESTINATION_KEYS.filter(
  (k) => LOCATIONS[k].region === 'east_bay',
)

/** For UI optgroups */
export const DESTINATION_GROUPS = [
  {
    label: 'SF',
    options: sfDestKeys.map((key) => ({
      key,
      label: LOCATIONS[key].label,
    })),
  },
  {
    label: 'East Bay',
    options: eastBayDestKeys.map((key) => ({
      key,
      label: LOCATIONS[key].label,
    })),
  },
]
