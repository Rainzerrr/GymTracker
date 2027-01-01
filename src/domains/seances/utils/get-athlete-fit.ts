// Pratiquants photographiés en pied : recadrés sur le buste, on ne reconnaît plus le mouvement.
const FULL_LENGTH_PHOTOS = ['leg-curl-debout-poulie', 'shrug-halteres']

export const getAthleteFit = (imageUrl: string): 'contain' | 'cover' =>
  FULL_LENGTH_PHOTOS.some((name) => imageUrl.endsWith(`/${name}.webp`)) ? 'contain' : 'cover'
