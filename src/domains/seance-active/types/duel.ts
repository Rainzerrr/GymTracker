// Une série contre la même série de la dernière fois
export type DuelRound = 'won' | 'tied' | 'lost'

export type DuelResult = 'won' | 'tied' | 'lost'

export type Duel = {
  rounds: DuelRound[]
  won: number
  lost: number
  result: DuelResult
}
