import type { Tier, TierSubLevel } from '../../types/tier'
import { getSubLevelRoman } from '../../utils/get-sub-level-roman'
import { RankPlateDial } from './rank-plate-dial'
import './rank-plate.scss'

type RankPlateProps = {
  tier: Tier
  subLevel: TierSubLevel
  // Avancement vers le palier suivant, entre 0 et 1. Sans lui, le disque est montré seul.
  progress?: number
  size?: 'xs' | 'sm' | 'md' | 'lg'
}

// Un rang, c'est un disque de fonte gravé : sa matière dit le rang, ses poignées ouvertes le palier.
export const RankPlate = ({ tier, subLevel, progress, size = 'md' }: RankPlateProps) => (
  <span className={`rank-plate rank-plate--${size} rank-plate--${tier}`} aria-hidden="true">
    {progress !== undefined && <RankPlateDial progress={progress} />}
    <span className="rank-plate__disc">
      <svg className="rank-plate__engraving" viewBox="0 0 100 100">
        <circle className="rank-plate__groove" cx="50" cy="50" r="45" />
        <circle className="rank-plate__groove" cx="50" cy="50" r="24" />
        {[1, 2, 3].map((slot) => (
          <path
            key={slot}
            className={
              slot <= subLevel ? 'rank-plate__slot rank-plate__slot--open' : 'rank-plate__slot'
            }
            d="M 31.8 20.4 A 34.8 34.8 0 0 1 68.2 20.4"
            transform={`rotate(${(slot - 1) * 120} 50 50)`}
          />
        ))}
      </svg>
      <span className="rank-plate__hub">{getSubLevelRoman(subLevel)}</span>
    </span>
  </span>
)
