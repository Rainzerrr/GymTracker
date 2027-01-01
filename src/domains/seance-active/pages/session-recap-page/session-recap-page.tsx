import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate } from 'react-router-dom'
import { Button } from '@shared/atoms/button'
import { Panel } from '@shared/atoms/panel'
import { Tag } from '@shared/atoms/tag'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { PageTemplate } from '@shared/templates/page-template'
import { useSessionRecap } from '../../hooks/use-session-recap'
import { DuelCard } from '../../organisms/duel-card'
import { ProgramProposalCard } from '../../organisms/program-proposal'
import { RankUpCeremony } from '../../organisms/rank-up-ceremony'
import { RecapHero } from '../../organisms/recap-hero'
import { RecapStats } from '../../organisms/recap-stats'
import { RecordList } from '../../organisms/record-list'
import { formatRecapTitle } from '../../utils/format-recap-title'

export const SessionRecapPage = () => {
  const navigate = useNavigate()
  const { t } = useTranslation('seanceActive')
  const recap = useSessionRecap()
  const { summary, xpGained, records, rankUps, duel } = recap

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
        {records.length > 1 && <RecordList records={records} />}
        <RecapStats
          durationMinutes={summary.durationMinutes}
          setCount={recap.setCount}
          liftedKilograms={recap.liftedKilograms}
          streakSessions={recap.streakSessions}
        />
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
