import type { ComponentType } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { SegmentedControl } from '@shared/molecules/segmented-control'
import { CurvesView } from '../../blocks/curves-view'
import { RanksView } from '../../blocks/ranks-view'
import { SessionsView } from '../../blocks/sessions-view'
import { VolumeView } from '../../blocks/volume-view'
import { PROGRESSION_VIEWS, PROGRESSION_VIEW_PATHS } from '../../data/progression-views'
import { useProgressionSubtitle } from '../../hooks/use-progression-subtitle'
import type { ProgressionView } from '../../types/progression-view'
import './progression-page.scss'

type ProgressionPageProps = {
  // Donnée par l'adresse, pas par un état : voir PROGRESSION_VIEW_PATHS
  view: ProgressionView
}

const VIEW_CONTENTS: Record<ProgressionView, ComponentType> = {
  sessions: SessionsView,
  curves: CurvesView,
  ranks: RanksView,
  volume: VolumeView,
}

export const ProgressionPage = ({ view }: ProgressionPageProps) => {
  const navigate = useNavigate()
  const { t } = useTranslation('progression')
  const subtitle = useProgressionSubtitle(view)
  const Content = VIEW_CONTENTS[view]

  return (
    <main className="progression-page">
      <div className="progression-page__title">
        <ScreenTitle title={t('title')} subtitle={subtitle} />
      </div>
      <SegmentedControl
        label={t('views.label')}
        segments={PROGRESSION_VIEWS.map((value) => ({ value, label: t(`views.${value}`) }))}
        value={view}
        onChange={(next) => navigate(PROGRESSION_VIEW_PATHS[next])}
      />
      <Content />
    </main>
  )
}
