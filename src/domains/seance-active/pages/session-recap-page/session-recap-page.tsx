import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate } from 'react-router-dom'
import { Button } from '@shared/atoms/button'
import { Panel } from '@shared/atoms/panel'
import { Tag } from '@shared/atoms/tag'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { StatTile } from '@shared/molecules/stat-tile'
import { PageTemplate } from '@shared/templates/page-template'
import { useSessionRecap } from '../../hooks/use-session-recap'
import { DuelCard } from '../../organisms/duel-card'
import { ProgramProposalCard } from '../../organisms/program-proposal'
import { RankUpCeremony } from '../../organisms/rank-up-ceremony'
import { RecapHero } from '../../organisms/recap-hero'
import { formatRecapTitle } from '../../utils/format-recap-title'
import './session-recap-page.scss'

export const SessionRecapPage = () => {
  const navigate = useNavigate()
  const { t } = useTranslation('seanceActive')
  const recap = useSessionRecap()
  const { summary, setCount, streakSessions, xpGained, records, rankUps, duel } = recap

  if (!summary) {
    return <Navigate to="/" replace />
  }

  if (rankUps.length > 0 && !summary.hasSeenRankUps) {
    return (
      <PageTemplate>
        <RankUpCeremony rankUps={rankUps} onDone={recap.markRankUpsSeen} />
      </PageTemplate>
    )
  }

  return (
    <PageTemplate header={<Tag icon="check" label={t('recap.badge', { name: summary.title })} />}>
      <ScreenTitle title={formatRecapTitle(t, records.length, rankUps.length, duel)} size="lg" />
      <RecapHero
        imageUrl={summary.imageUrl}
        record={records[0]}
        rankUp={rankUps[0]}
        xpGained={xpGained}
      />
      <Panel>
        {duel && <DuelCard duel={duel} />}
        <div className="session-recap-page__stats">
          <StatTile value={String(summary.durationMinutes)} label={t('stats.minutes')} />
          <StatTile value={String(setCount)} label={t('stats.sets', { count: setCount })} />
          <StatTile value={String(streakSessions)} label={t('stats.streak')} />
        </div>
        {summary.proposal && (
          <ProgramProposalCard proposal={summary.proposal} onAnswered={recap.clearProposal} />
        )}
        <Button
          label={t('recap.backToHome')}
          variant="accent"
          size="lg"
          fullWidth
          onClick={() => navigate('/')}
        />
      </Panel>
    </PageTemplate>
  )
}
