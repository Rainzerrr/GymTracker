const TICK_COUNT = 48
const TICKS = Array.from({ length: TICK_COUNT }, (_unused, index) => index)

type RankPlateDialProps = { progress: number }

// Couronne graduée autour du disque, comme un cadran de précision.
export const RankPlateDial = ({ progress }: RankPlateDialProps) => (
  <svg className="rank-plate__dial" viewBox="0 0 100 100">
    {TICKS.map((tick) => (
      <line
        key={tick}
        className={
          tick < progress * TICK_COUNT
            ? 'rank-plate__tick rank-plate__tick--on'
            : 'rank-plate__tick'
        }
        x1="50"
        y1="1"
        x2="50"
        y2="5.5"
        transform={`rotate(${(tick * 360) / TICK_COUNT} 50 50)`}
      />
    ))}
  </svg>
)
