// Photos détourées disponibles, par exercice. Un exercice absent de la liste affiche l'icône de son
// matériel : mieux vaut un repère neutre qu'une photo qui montre un autre mouvement.
// Ajouter une photo = déposer le PNG dans assets-src/images/athletes, lancer
// `npm run optimize:images`, puis l'associer ici.
export const EXERCISE_ILLUSTRATIONS: Record<string, string> = {
  'barre-au-front': 'barre-au-front',
  'butterfly-machine': 'butterfly-machine',
  'curl-concentration-haltere': 'curl-concentration-haltere',
  'curl-halteres-alterne': 'curl-halteres-alterne',
  'curl-incline-halteres': 'curl-halteres-alterne',
  'curl-barre': 'curl-inverse-barre',
  'curl-inverse-barre': 'curl-inverse-barre',
  'curl-pupitre-barre': 'curl-inverse-barre',
  'curl-poulie-basse': 'curl-poulie-basse',
  'ecarte-poulie-vis-a-vis': 'elevations-laterales-machine',
  'elevations-laterales': 'elevations-laterales',
  'elevations-laterales-machine': 'elevations-laterales',
  'extension-triceps-corde-poulie': 'extension-triceps-corde-poulie',
  'extension-triceps-poulie': 'curl-poulie-basse',
  'face-pull-poulie': 'face-pull',
  'leg-curl-debout-poulie': 'leg-curl-debout-poulie',
  'leg-extension': 'leg-extension',
  'shrug-barre': 'souleve-terre-classique-barre',
  'shrug-halteres': 'shrug-halteres',
  'souleve-terre-classique-barre': 'souleve-terre-classique-barre',
  'tirage-horizontal-machine': 'tirage-horizontal-machine',
  'tirage-prise-large-poulie': 'tirage-prise-serree-poulie',
  'tirage-prise-serree-poulie': 'tirage-prise-serree-poulie',
  'tirage-vertical-poulie': 'tirage-prise-serree-poulie',
}
