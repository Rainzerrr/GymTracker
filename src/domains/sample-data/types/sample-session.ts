// Exercice d'une séance d'exemple, et la façon dont il progresse au fil des semaines.
export type SampleExercise = {
  libraryExerciseId: string
  sets: number
  minReps: number
  maxReps: number
  // Charge du premier jour (kg), puis ce qu'on ajoute une fois le haut de la fourchette atteint.
  // Zéro pour un exercice au poids du corps, qui progresse en répétitions.
  startKg: number
  stepKg: number
  restLabel: string
  linkedToNext?: boolean
}

export type SampleSession = {
  id: string
  name: string
  focusLabel: string
  averageMinutes: number
  exercises: SampleExercise[]
}
