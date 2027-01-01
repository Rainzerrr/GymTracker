import type { SessionExercise } from '@domains/seances/types/session-exercise'
import { parseSetCount } from '@domains/seances/utils/parse-set-count'
import type { LiveExercise, LiveSession } from '../../types/live-session'

export type SessionChanges = {
  addedSets: number
  removedSets: number
  addedExercises: number
  removedExercises: number
  replacedExercises: number
  reordered: number
  supersets: number
}

const programIdOf = (exercise: LiveExercise) => exercise.replacesId ?? exercise.id

// Un exercice entamé puis remplacé compte pour une seule ligne du programme : son remplaçant.
const mergeReplaced = (exercises: LiveExercise[]): LiveExercise[] => {
  const replacements = new Map(
    exercises.flatMap((exercise) =>
      exercise.replacesId ? [[exercise.replacesId, exercise] as const] : [],
    ),
  )
  const startedSetsOf = (programId: string) =>
    exercises
      .filter((exercise) => programIdOf(exercise) === programId)
      .reduce((total, exercise) => total + exercise.setCount, 0)

  return exercises
    .filter((exercise) => (replacements.get(programIdOf(exercise)) ?? exercise) === exercise)
    .map((exercise) => ({ ...exercise, setCount: startedSetsOf(programIdOf(exercise)) }))
}

type Link = { id: string; linkedToNext: boolean }

// « a>b » pour deux exercices enchaînés
const linksOf = (exercises: Link[]): string[] =>
  exercises.flatMap(({ id, linkedToNext }, index) => {
    const next = exercises[index + 1]

    return linkedToNext && next ? [`${id}>${next.id}`] : []
  })

const isSameList = (a: string[], b: string[]): boolean =>
  a.length === b.length && a.every((value, index) => value === b[index])

const hasNewOrder = (program: SessionExercise[], exercises: LiveExercise[]): boolean => {
  const order = exercises.map(programIdOf)
  const programIds = program.map(({ id }) => id)

  return !isSameList(
    order.filter((id) => programIds.includes(id)),
    programIds.filter((id) => order.includes(id)),
  )
}

// Un exercice retiré emporte son superset : ce n'est pas un changement de plus.
const hasNewSupersets = (program: SessionExercise[], exercises: LiveExercise[]): boolean => {
  const live = exercises.map((exercise) => ({ ...exercise, id: programIdOf(exercise) }))
  const liveIds = live.map(({ id }) => id)
  const isKept = (link: string) => link.split('>').every((id) => liveIds.includes(id))

  return !isSameList(linksOf(program).filter(isKept).sort(), linksOf(live).sort())
}

export const describeChanges = (
  program: SessionExercise[],
  session: LiveSession,
): SessionChanges => {
  const programById = new Map(program.map((exercise) => [exercise.id, exercise]))
  const exercises = mergeReplaced(session.exercises)
  const keptIds = new Set(exercises.map(programIdOf))
  const setDifferences = exercises.flatMap((exercise) => {
    const original = programById.get(programIdOf(exercise))

    return original ? [exercise.setCount - parseSetCount(original.targetLabel)] : []
  })
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

  return {
    addedSets: sum(setDifferences.filter((difference) => difference > 0)),
    removedSets: sum(setDifferences.filter((difference) => difference < 0).map(Math.abs)),
    addedExercises: exercises.filter((exercise) => !programById.has(programIdOf(exercise))).length,
    removedExercises: program.filter(({ id }) => !keptIds.has(id)).length,
    replacedExercises: exercises.filter((exercise) => {
      const original = programById.get(programIdOf(exercise))

      return original && original.libraryExerciseId !== exercise.libraryExerciseId
    }).length,
    reordered: session.hasReordered && hasNewOrder(program, exercises) ? 1 : 0,
    supersets: hasNewSupersets(program, exercises) ? 1 : 0,
  }
}

export const hasChanges = (changes: SessionChanges): boolean =>
  Object.values(changes).some((count) => count > 0)

const toProgramExercise = (exercise: LiveExercise): SessionExercise => ({
  id: exercise.id,
  libraryExerciseId: exercise.libraryExerciseId,
  name: exercise.name,
  thumbnailUrl: exercise.thumbnailUrl,
  targetLabel: exercise.targetLabel.replace(/^\d+/, String(exercise.setCount)),
  restLabel: exercise.restLabel,
  linkedToNext: exercise.linkedToNext,
})

// Programme mis à jour. Un exercice simplement fait « plus tard » reprend sa place habituelle.
export const applyChanges = (
  program: SessionExercise[],
  session: LiveSession,
): SessionExercise[] => {
  const exercises = mergeReplaced(session.exercises)

  if (session.hasReordered) {
    return exercises.map(toProgramExercise)
  }

  const positionOf = (exercise: LiveExercise) => {
    const position = program.findIndex(({ id }) => id === programIdOf(exercise))

    return position === -1 ? program.length : position
  }

  return [...exercises].sort((a, b) => positionOf(a) - positionOf(b)).map(toProgramExercise)
}
