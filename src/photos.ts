/**
 * Photographs from Pexels, free for commercial use under the Pexels licence.
 * The people in them are models, not DukaOps customers: never caption them as such.
 * Files: public/photos/<name>-1000.webp and -520.webp. The small faces are
 * Pexels 7690317, 6867941, 6868275, 36053652 and 13456097.
 */
export const PHOTOS = {
  hero: { width: 960, height: 1067 }, // Pexels 7464701
  order: { width: 1000, height: 1000 }, // Pexels 6000097
  call: { width: 1000, height: 1000 }, // Pexels 7690317
  pack: { width: 1000, height: 1000 }, // Pexels 7464690
  ride: { width: 902, height: 901 }, // Pexels 6867941
  open: { width: 1000, height: 1000 }, // Pexels 6969911
  owner: { width: 1000, height: 1000 }, // Pexels 7552726
  fashion: { width: 960, height: 1067 }, // Pexels 8484130
  food: { width: 1000, height: 1005 }, // Pexels 40045494
  beauty: { width: 1000, height: 741 }, // Pexels 7690313
  parcels: { width: 1000, height: 1245 }, // Pexels 7552575
  portrait: { width: 1000, height: 1250 }, // Pexels 37357477
  team: { width: 1000, height: 834 }, // Pexels 9301305
  joy: { width: 1000, height: 1250 }, // Pexels 33721646
  desk: { width: 1000, height: 889 }, // Pexels 5685959
} as const

export type PhotoName = keyof typeof PHOTOS
