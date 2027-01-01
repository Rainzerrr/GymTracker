import './stat-tile.scss'

type StatTileProps = {
  value: string
  label: string
}

export const StatTile = ({ value, label }: StatTileProps) => (
  <div className="stat-tile">
    <span className="stat-tile__value">{value}</span>
    <span className="stat-tile__label">{label}</span>
  </div>
)
