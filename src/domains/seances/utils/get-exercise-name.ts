import i18n from '@shared/i18n/i18n'

// Les noms français font foi (bibliothèque, séances enregistrées) ; les autres langues passent par
// une table de traduction, avec le nom enregistré en repli.
export const getExerciseName = (libraryExerciseId: string, name: string): string =>
  i18n.language === 'fr'
    ? name
    : i18n.t(libraryExerciseId, { ns: 'exerciseNames', defaultValue: name })
