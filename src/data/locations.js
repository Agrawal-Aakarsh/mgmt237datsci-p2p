/** @typedef {'origin' | 'destination'} LocationType */
/** @typedef {'mission' | 'sf' | 'east_bay'} Region */

/**
 * Canonical coordinates for grouping and maps.
 * @type {Record<string, { label: string; lat: number; lng: number; type: LocationType; region: Region }>}
 */
export const LOCATIONS = {
  taqueria_cancun: {
    label: 'Taqueria Cancun',
    lat: 37.752,
    lng: -122.418,
    type: 'origin',
    region: 'mission',
  },
  limon: {
    label: 'Limon',
    lat: 37.758,
    lng: -122.421,
    type: 'origin',
    region: 'mission',
  },
  zeitgeist: {
    label: 'Zeitgeist',
    lat: 37.769,
    lng: -122.422,
    type: 'origin',
    region: 'mission',
  },
  foreign_cinema: {
    label: 'Foreign Cinema',
    lat: 37.756,
    lng: -122.421,
    type: 'origin',
    region: 'mission',
  },
  lolo: {
    label: 'Loló',
    lat: 37.761,
    lng: -122.421,
    type: 'origin',
    region: 'mission',
  },
  bart_16: {
    label: '16th St Mission BART',
    lat: 37.765,
    lng: -122.419,
    type: 'destination',
    region: 'sf',
  },
  bart_24: {
    label: '24th St Mission BART',
    lat: 37.752,
    lng: -122.418,
    type: 'destination',
    region: 'sf',
  },
  dolores: {
    label: 'Dolores Park',
    lat: 37.759,
    lng: -122.427,
    type: 'destination',
    region: 'sf',
  },
  rockridge_bart: {
    label: 'Rockridge BART',
    lat: 37.844,
    lng: -122.251,
    type: 'destination',
    region: 'east_bay',
  },
  macarthur_bart: {
    label: 'MacArthur BART',
    lat: 37.829,
    lng: -122.267,
    type: 'destination',
    region: 'east_bay',
  },
  downtown_berkeley_bart: {
    label: 'Downtown Berkeley BART',
    lat: 37.87,
    lng: -122.268,
    type: 'destination',
    region: 'east_bay',
  },
  ashby_bart: {
    label: 'Ashby BART',
    lat: 37.853,
    lng: -122.27,
    type: 'destination',
    region: 'east_bay',
  },
  lake_merritt_bart: {
    label: 'Lake Merritt BART',
    lat: 37.797,
    lng: -122.265,
    type: 'destination',
    region: 'east_bay',
  },
  emeryville_amtrak: {
    label: 'Emeryville Amtrak',
    lat: 37.84,
    lng: -122.291,
    type: 'destination',
    region: 'east_bay',
  },
  north_berkeley_bart: {
    label: 'North Berkeley BART',
    lat: 37.874,
    lng: -122.283,
    type: 'destination',
    region: 'east_bay',
  },
}

export const ORIGIN_KEYS = Object.keys(LOCATIONS).filter(
  (k) => LOCATIONS[k].type === 'origin',
)

export const DESTINATION_KEYS = Object.keys(LOCATIONS).filter(
  (k) => LOCATIONS[k].type === 'destination',
)
