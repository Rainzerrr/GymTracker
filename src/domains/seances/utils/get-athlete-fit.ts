// Photos en pied ou tout en largeur : recadrées sur le buste, on ne reconnaît plus le mouvement.
const WHOLE_PHOTOS = [
  'charge-disque',
  'developpe-couche-barre',
  'developpe-incline-halteres',
  'developpe-militaire-halteres',
  'dips-lestes',
  'elevations-laterales',
  'extension-triceps-corde-poulie',
  'leg-curl-debout-poulie',
  'oiseau-halteres',
  'pompes-lestees',
  'solevele-terre-roumain',
  'souleve-terre-classique-barre',
  'squat-avant-barre',
  'squat-barre-libre',
  'squat-gobelet',
  'tirage-horizontal-unilateral',
  'tractions-pronation',
]

export const getAthleteFit = (imageUrl: string): 'contain' | 'cover' =>
  WHOLE_PHOTOS.some((name) => imageUrl.endsWith(`/${name}.webp`)) ? 'contain' : 'cover'
