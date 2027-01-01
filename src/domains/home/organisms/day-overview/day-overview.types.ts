import type { useHomeOverview } from '../../hooks/use-home-overview'

export type DayOverviewProps = {
  overview: ReturnType<typeof useHomeOverview>
}
