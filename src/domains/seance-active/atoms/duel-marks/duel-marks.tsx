import type { DuelRound } from '../../types/duel'
import './duel-marks.scss'

type DuelMarksProps = { rounds: DuelRound[] }

// Une marque par série ou par séance : haute et pleine gagnée, courte à égalité, creuse perdue.
export const DuelMarks = ({ rounds }: DuelMarksProps) => (
  <span className="duel-marks" aria-hidden="true">
    {rounds.map((round, index) => (
      <span key={index} className={`duel-marks__mark duel-marks__mark--${round}`} />
    ))}
  </span>
)
