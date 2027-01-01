import type { SessionExercise } from '../types/session-exercise'

// Un superset est une suite d'exercices reliés par `linkedToNext`. Ces fonctions modifient la
// séance sans jamais laisser de lien vers un exercice qui n'en fait plus partie.

const setLink = (exercises: SessionExercise[], index: number, linkedToNext: boolean) =>
  exercises.map((exercise, position) =>
    position === index ? { ...exercise, linkedToNext } : exercise,
  )

export const getSupersetBounds = (exercises: SessionExercise[], index: number) => {
  let start = index
  let end = index

  while (start > 0 && exercises[start - 1].linkedToNext) start -= 1
  while (end < exercises.length - 1 && exercises[end].linkedToNext) end += 1

  return { start, end }
}

export const removeExercise = (exercises: SessionExercise[], index: number): SessionExercise[] => {
  const { end } = getSupersetBounds(exercises, index)
  const isLastOfSuperset = index === end
  const next = isLastOfSuperset && index > 0 ? setLink(exercises, index - 1, false) : exercises

  return next.filter((_exercise, position) => position !== index)
}

// Déplacé à l'intérieur de son superset, l'exercice y reste ; déposé au milieu d'un autre, il le
// rejoint ; partout ailleurs, il devient indépendant.
export const moveExercise = (
  exercises: SessionExercise[],
  from: number,
  to: number,
): SessionExercise[] => {
  const { start, end } = getSupersetBounds(exercises, from)
  const moved = exercises[from]

  if (to >= start && to <= end) {
    const reordered = exercises.filter((_exercise, position) => position !== from)
    reordered.splice(to, 0, moved)

    return reordered.map((exercise, position) => ({
      ...exercise,
      linkedToNext: exercises[position].linkedToNext,
    }))
  }

  const others = removeExercise(exercises, from)
  const joinsSuperset = to > 0 && to < others.length && others[to - 1].linkedToNext

  return [...others.slice(0, to), { ...moved, linkedToNext: joinsSuperset }, ...others.slice(to)]
}

export const linkToNext = (exercises: SessionExercise[], index: number) =>
  setLink(exercises, index, true)

export const leaveSuperset = (exercises: SessionExercise[], index: number): SessionExercise[] => {
  const { start, end } = getSupersetBounds(exercises, index)

  return index === start
    ? setLink(exercises, index, false)
    : setLink(moveExercise(exercises, index, end), end - 1, false)
}

// Un cran vers le haut (-1) ou le bas (1) : on sort d'abord du superset, et un superset voisin se
// franchit d'un bloc. `null` quand l'exercice est déjà tout au bout.
export const stepExercise = (
  exercises: SessionExercise[],
  index: number,
  direction: -1 | 1,
): SessionExercise[] | null => {
  const { start, end } = getSupersetBounds(exercises, index)
  const target = index + direction

  if (start !== end) {
    const staysInside = target >= start && target <= end

    return staysInside ? moveExercise(exercises, index, target) : leaveSuperset(exercises, index)
  }

  if (target < 0 || target >= exercises.length) {
    return null
  }

  const neighbour = getSupersetBounds(exercises, target)

  return moveExercise(exercises, index, direction === 1 ? neighbour.end : neighbour.start)
}
