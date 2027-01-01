export type OpenSheet =
  | { kind: 'picker'; exerciseIndex: number }
  | { kind: 'set'; exerciseIndex: number; setIndex: number }
