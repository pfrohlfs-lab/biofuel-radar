// Drone footage for the "Drone" zoom level of the satellite panel.
// All clips: Pexels (https://www.pexels.com/license/) — free to use and modify, no attribution required
// (credited anyway). Clips are illustrative: they show the crop and the harvest, not the tracked farm.
// "place" says only what the clip page supports: title/description, or the uploader's profile location.
// Files: trimmed, muted 720p loops in public/video/, made with scripts/make_drone_loops.sh.

export type DroneClip = {
  id: string // Pexels video id
  url: string // Pexels clip page
  file: string // basename in public/video/ (.mp4 + .jpg poster)
  title: string
  place: string
  author: string
}

const PALM: DroneClip[] = [
  { id: '32469630', url: 'https://www.pexels.com/video/aerial-view-of-lush-palm-oil-plantation-at-daytime-32469630/', file: 'palm-plantation-day', title: 'Oil palm plantation', place: 'Malaysia · uploader in Perak', author: 'SweeMing Young' },
  { id: '35454090', url: 'https://www.pexels.com/video/aerial-view-of-palm-oil-plantation-at-sunset-35454090/', file: 'palm-plantation-sunset', title: 'Oil palm plantation at sunset', place: 'Malaysia · uploader in Perak', author: 'SweeMing Young' },
  { id: '31005377', url: 'https://www.pexels.com/video/aerial-view-of-palm-oil-plantation-road-31005377/', file: 'palm-plantation-road', title: 'Estate road through oil palms', place: 'Sarawak, Borneo · Malaysia', author: 'chet ong' },
  { id: '35226565', url: 'https://www.pexels.com/video/aerial-view-of-palm-oil-plantation-deforestation-35226565/', file: 'palm-clearing', title: 'Felled palm rows (replanting or clearing)', place: 'Malaysia · uploader in Perak', author: 'SweeMing Young' },
]

const SOY_BR: DroneClip[] = [
  { id: '32608502', url: 'https://www.pexels.com/video/drone-view-of-soybean-harvest-with-combines-32608502/', file: 'soy-harvest-combines', title: 'Soybean harvest, combines in line', place: 'Brazil · uploader in Paragominas, PA', author: 'Melquizedeque Almeida' },
  { id: '32089141', url: 'https://www.pexels.com/video/aerial-view-of-soybean-harvesting-in-brazil-32089141/', file: 'soy-harvest-brazil', title: 'Soybean harvest', place: 'Brazil · uploader in Paragominas, PA', author: 'Melquizedeque Almeida' },
  { id: '7547930', url: 'https://www.pexels.com/video/drone-footage-of-a-combine-harvester-harvesting-on-a-soya-beans-7547930/', file: 'soy-harvest-tractors', title: 'Soybean harvest, combines and tractors', place: 'Brazil · uploader in São Borja, RS', author: 'Italo Bicca' },
]

// Top-down harvest in a tall green crop. Pexels does not name the crop; it looks like sugarcane.
const CANE: DroneClip[] = [
  { id: '5356930', url: 'https://www.pexels.com/video/aerial-footage-of-a-machine-harvesting-5356930/', file: 'harvest-argentina', title: 'Harvester and cart, likely sugarcane (crop not stated)', place: 'Argentina · uploader in Buenos Aires', author: 'Juan Manuel Ferraro' },
]

const RAPESEED: DroneClip[] = [
  { id: '16984635', url: 'https://www.pexels.com/video/an-aerial-view-of-a-field-of-canola-16984635/', file: 'rapeseed-bloom', title: 'Rapeseed in bloom', place: 'Drenthe, Netherlands', author: 'Matthias Groeneveld' },
]

export const DRONE: Record<string, DroneClip[]> = {
  'id-palm': PALM,
  'br-matogrosso': SOY_BR,
  'ar-pampas': SOY_BR,
  'us-cornbelt': [
    { id: '20434582', url: 'https://www.pexels.com/video/an-aerial-view-of-a-combine-harvesting-corn-20434582/', file: 'corn-harvest', title: 'Corn harvest with combine', place: 'United States · uploader profile', author: 'Tom Fisk' },
  ],
  'eu-rapeseed': RAPESEED,
  'ca-canola': RAPESEED,
  'au-canola': RAPESEED,
  'br-saopaulo': CANE,
  'in-cane': CANE,
}
