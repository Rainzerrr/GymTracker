import type { LibraryExercise } from '@domains/seances/types/library-exercise'

const MAX_SUGGESTIONS = 3

const countShared = (left: string[], right: string[]) =>
  left.filter((item) => right.includes(item)).length

type Options = {
  library: LibraryExercise[]
  exercise: LibraryExercise
  // Exercices déjà prévus aujourd'hui
  excludedIds: string[]
  // Exercices déjà pratiqués : à muscles égaux, on propose d'abord ce qu'on connaît
  knownIds: string[]
}

export const suggestAlternatives = ({
  library,
  exercise,
  excludedIds,
  knownIds,
}: Options): LibraryExercise[] => {
  const scoreOf = (candidate: LibraryExercise) =>
    countShared(candidate.primaryMuscles, exercise.primaryMuscles) * 4 +
    countShared(candidate.secondaryMuscles, exercise.secondaryMuscles) +
    (candidate.movement === exercise.movement ? 2 : 0) +
    (knownIds.includes(candidate.id) ? 3 : 0)

  return library
    .filter(
      (candidate) =>
        candidate.id !== exercise.id &&
        !excludedIds.includes(candidate.id) &&
        countShared(candidate.primaryMuscles, exercise.primaryMuscles) > 0,
    )
    .sort((a, b) => scoreOf(b) - scoreOf(a))
    .slice(0, MAX_SUGGESTIONS)
}
