export type ExerciseConfig = {
  sets: number
  // Autant de répétitions que possible : la fourchette est alors ignorée
  isMax: boolean
  repsMin: number
  repsMax: number
  restSeconds: number
}
