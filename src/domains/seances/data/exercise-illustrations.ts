// Photos détourées disponibles, par exercice. Un exercice absent de la liste affiche l'icône de son
// matériel : mieux vaut un repère neutre qu'une photo qui montre un autre mouvement.
// Ajouter une photo = déposer le WebP détouré (1300 px de haut environ) dans
// public/images/athletes, lancer `npm run optimize:images`, puis l'associer ici.
export const EXERCISE_ILLUSTRATIONS: Record<string, string> = {
  // Pectoraux
  'developpe-couche-barre': 'developpe-couche-barre',
  'developpe-couche-halteres': 'developpe-couche-halteres',
  'developpe-incline-barre': 'developpe-incline-barre',
  'developpe-incline-halteres': 'developpe-incline-halteres',
  'dips-lestes': 'dips-lestes',
  'dips-poids-du-corps': 'dips-poids-du-corps',
  'ecarte-poulie-vis-a-vis': 'ecarte-poulie-vis-a-vis',
  'butterfly-machine': 'butterfly-machine',
  'presse-pectoraux-machine': 'presse-pectoraux-machine',
  pompes: 'pompes',
  // Dos
  'tractions-pronation': 'tractions-pronation',
  'tirage-vertical-poulie': 'tirage-vertical-poulie',
  'tirage-prise-large-poulie': 'tirage-prise-large-poulie',
  'rowing-poulie-basse': 'rowing-poulie-basse',
  'rowing-halteres-un-bras': 'rowing-halteres-un-bras',
  'souleve-terre-classique-barre': 'souleve-terre-classique-barre',
  // Épaules
  'developpe-militaire-halteres': 'developpe-militaire-halteres',
  'arnold-press-halteres': 'developpe-militaire-halteres',
  'elevations-laterales': 'elevations-laterales',
  'elevations-laterales-poulie': 'elevations-laterales',
  'elevations-laterales-machine': 'elevations-laterales',
  'face-pull-poulie': 'face-pull',
  'oiseau-halteres': 'oiseau-halteres',
  'oiseau-poulie': 'oiseau-halteres',
  'butterfly-inverse-machine': 'oiseau-halteres',
  'shrug-barre': 'shrug-barre',
  'shrug-halteres': 'shrug-barre',
  // Bras
  'curl-barre': 'curl-barre',
  'curl-inverse-barre': 'curl-barre',
  'curl-halteres-alterne': 'curl-halteres-alterne',
  'curl-incline-halteres': 'curl-incline-halteres',
  'curl-incline-unilateral-haltere': 'curl-incline-halteres',
  'curl-marteau-halteres': 'curl-marteau-halteres',
  'curl-concentration-haltere': 'curl-concentration-haltere',
  'curl-pupitre-halteres': 'curl-pupitre-halteres',
  'extension-triceps-corde-poulie': 'extension-triceps-corde-poulie',
  'extension-triceps-unilaterale-poulie': 'extension-triceps-unilaterale-poulie',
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
