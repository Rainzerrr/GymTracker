import { useTranslation } from 'react-i18next'
import { useSessions } from '@domains/seances/hooks/use-sessions'
import { Button } from '@shared/atoms/button'
import type { ProgramProposal } from '../../types/session-summary'
import { formatChanges } from '../../utils/format-changes'
import './program-proposal.scss'

type ProgramProposalCardProps = {
  proposal: ProgramProposal
  onAnswered: () => void
}

// Les changements faits pendant la séance ne touchent le programme que si on le demande.
export const ProgramProposalCard = ({ proposal, onAnswered }: ProgramProposalCardProps) => {
  const { t } = useTranslation('seanceActive')
  const { getSession, updateSession } = useSessions()
  const program = getSession(proposal.sessionId)

  const handleUpdate = () => {
    if (program) {
      updateSession(program.id, { ...program, exercises: proposal.exercises })
    }

    onAnswered()
  }

  return (
    <section className="program-proposal">
      <h2 className="program-proposal__title">{t('proposal.title')}</h2>
      <p className="program-proposal__changes">{formatChanges(t, proposal.changes)}</p>
      <div className="program-proposal__actions">
        <Button
          label={t('proposal.once')}
          variant="quiet"
          size="sm"
          fullWidth
          onClick={onAnswered}
        />
        <Button
          label={t('proposal.update')}
          variant="wash"
          size="sm"
          fullWidth
          onClick={handleUpdate}
        />
      </div>
    </section>
  )
}
