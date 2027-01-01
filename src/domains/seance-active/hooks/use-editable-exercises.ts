import { useState } from 'react'
import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import type { LibraryExercise } from '@domains/seances/types/library-exercise'
import type { SessionExercise } from '@domains/seances/types/session-exercise'
import { isBodyweightEquipment } from '@domains/seances/utils/is-bodyweight-equipment'
import type { EditableExercise } from '../types/editable-exercise'
import type { SetLogEntry } from '../types/set-log-entry'
import type { SetPrefill } from '../utils/set-prefill'

const identityOf = (exercise: LibraryExercise) => ({
  libraryExerciseId: exercise.id,
  name: exercise.name,
  thumbnailUrl: exercise.thumbnailUrl,
  muscleGroup: getLibraryExercise(exercise.id)?.muscleGroup,
  isBodyweight: isBodyweightEquipment(exercise.equipment),
})

// Liste d'exercices en cours de correction. Rien n'est enregistré avant « Enregistrer ».
export const useEditableExercises = (
  initialExercises: EditableExercise[],
  prefillFor: (exercise: SessionExercise) => SetPrefill,
) => {
  const [exercises, setExercises] = useState(initialExercises)

  const update = (exerciseIndex: number, patch: Partial<EditableExercise>) =>
    setExercises((current) =>
      current.map((exercise, index) =>
        index === exerciseIndex ? { ...exercise, ...patch } : exercise,
      ),
    )
  const setsOf = (exerciseIndex: number) => exercises[exerciseIndex].sets

  const firstSetFor = (exercise: LibraryExercise): SetLogEntry => {
    const identity = identityOf(exercise)
    const { weight, reps } = prefillFor({
      ...identity,
      id: exercise.id,
      targetLabel: '',
      restLabel: '',
      linkedToNext: false,
    })

    return { weight: identity.isBodyweight ? 0 : weight, reps, rir: null }
  }

  return {
    exercises,
    isDirty: exercises !== initialExercises,
    setNote: (exerciseIndex: number, note: string) => update(exerciseIndex, { note }),
    // On ne touche qu'à l'identité de l'exercice : les séries et la note restent intactes.
    replaceExercise: (exerciseIndex: number, exercise: LibraryExercise) =>
      update(exerciseIndex, identityOf(exercise)),
    addExercise: (exercise: LibraryExercise) =>
      setExercises((current) => [
        ...current,
        { ...identityOf(exercise), sets: [firstSetFor(exercise)] },
      ]),
    removeExercise: (exerciseIndex: number) =>
      setExercises((current) => current.filter((_unused, index) => index !== exerciseIndex)),
    addSet: (exerciseIndex: number) => {
      const sets = setsOf(exerciseIndex)
      const lastSet = sets[sets.length - 1] ?? { weight: 0, reps: 1, rir: null }

      update(exerciseIndex, { sets: [...sets, { ...lastSet, rir: null }] })
    },
    correctSet: (exerciseIndex: number, setIndex: number, set: SetLogEntry) =>
      update(exerciseIndex, {
        sets: setsOf(exerciseIndex).map((current, index) => (index === setIndex ? set : current)),
      }),
    removeSet: (exerciseIndex: number, setIndex: number) =>
      update(exerciseIndex, {
        sets: setsOf(exerciseIndex).filter((_unused, index) => index !== setIndex),
      }),
  }
}
