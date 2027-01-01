// Photos détourées disponibles, par exercice. Un exercice absent de la liste affiche l'icône de son
// matériel : mieux vaut un repère neutre qu'une photo qui montre un autre mouvement.
// Ajouter une photo = déposer le WebP détouré (1300 px de haut environ) dans
// public/images/athletes, lancer `npm run optimize:images`, puis l'associer ici.
export const EXERCISE_ILLUSTRATIONS: Record<string, string> = {
  // Pectoraux
  'developpe-couche-barre': 'developpe-couche-barre',
  'developpe-couche-prise-serree-barre': 'developpe-couche-barre',
  'developpe-couche-smith-machine': 'developpe-couche-barre',
  'ecarte-poulie-vis-a-vis': 'ecarte-poulie-vis-a-vis',
  'butterfly-machine': 'butterfly-machine',
  'presse-pectoraux-machine': 'presse-pectoraux-machine',
  pompes: 'pompes-lestees',
  'pompes-lestees': 'pompes-lestees',
  // Dos
  'tractions-pronation': 'tractions-pronation',
  'tractions-supination': 'tractions-pronation',
  'tirage-vertical-poulie': 'tirage-vertical-poulie',
  'tirage-prise-large-poulie': 'tirage-vertical-poulie',
  'tirage-prise-serree-poulie': 'tirage-vertical-poulie',
  'rowing-poulie-basse': 'rowing-poulie-basse',
  'tirage-horizontal-machine': 'rowing-poulie-basse',
  'souleve-terre-classique-barre': 'souleve-terre-classique-barre',
  // Épaules
  'developpe-militaire-halteres': 'developpe-militaire-halteres',
  'arnold-press-halteres': 'developpe-militaire-halteres',
  'elevations-laterales': 'elevations-laterales',
  'elevations-laterales-poulie': 'elevations-laterales',
  'elevations-laterales-machine': 'elevations-laterales',
  'face-pull-poulie': 'face-pull',
  'oiseau-halteres': 'oiseau-halteres',
  'shrug-barre': 'shrug-barre',
  'shrug-halteres': 'shrug-barre',
  // Bras
  'curl-barre': 'curl-barre',
  'curl-inverse-barre': 'curl-barre',
  'curl-halteres-alterne': 'curl-halteres-alterne',
  'curl-incline-halteres': 'curl-halteres-alterne',
  'curl-marteau-halteres': 'curl-marteau-halteres',
  'curl-concentration-haltere': 'curl-concentration-haltere',
  'curl-pupitre-halteres': 'curl-pupitre-halteres',
  'extension-triceps-corde-poulie': 'extension-triceps-corde-poulie',
  'extension-triceps-poulie': 'extension-triceps-corde-poulie',
  // Jambes
  'squat-barre-libre': 'squat-barre-libre',
  'squat-smith-machine': 'squat-barre-libre',
  'squat-avant-barre': 'squat-avant-barre',
  'squat-gobelet': 'squat-gobelet',
  'solevele-terre-roumain': 'solevele-terre-roumain',
  'souleve-terre-jambes-tendues': 'solevele-terre-roumain',
  'leg-curl-debout-poulie': 'leg-curl-debout-poulie',
}
