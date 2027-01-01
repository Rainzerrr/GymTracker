import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { usePlayerLevel } from '@domains/progression/hooks/use-player-level'
import { useDataBackup } from '@shared/hooks/use-data-backup'
import { useBodyWeight } from '../../hooks/use-body-weight'
import { useProfilIdentity } from '../../hooks/use-profil-identity'
import { useProfilOverview } from '../../hooks/use-profil-overview'
import { BackupSheet } from '../../organisms/backup-sheet'
import { BodyWeightSheet } from '../../organisms/body-weight-sheet'
import { ProfilBodyWeight } from '../../organisms/profil-body-weight'
import { ProfilHeader } from '../../organisms/profil-header'
import { ProfilMenu } from '../../organisms/profil-menu'
import { ProfilTotals } from '../../organisms/profil-totals'
import './profil-page.scss'

export const ProfilPage = () => {
  const { t } = useTranslation('profil')
  const navigate = useNavigate()
  const [openSheet, setOpenSheet] = useState<'weight' | 'backup' | null>(null)
  const { displayName, setDisplayName, memberSinceIso } = useProfilIdentity()
  const { level, levelTitle, currentXp, xpToNextLevel } = usePlayerLevel()
  const { bodyWeightKg, isWeighed, history, recordBodyWeight, removeEntry } = useBodyWeight()
  const totals = useProfilOverview()
  const backup = useDataBackup()

  const closeSheet = () => setOpenSheet(null)

  return (
    <main className="profil-page">
      <ProfilHeader
        displayName={displayName}
        levelLabel={t('header.level', { level, title: levelTitle })}
        levelProgress={currentXp / xpToNextLevel}
        onSaveName={setDisplayName}
        onOpenSettings={() => navigate('/profil/reglages')}
      />
      <ProfilTotals {...totals} />
      <ProfilBodyWeight
        bodyWeightKg={isWeighed ? bodyWeightKg : null}
        history={history}
        onWeigh={() => setOpenSheet('weight')}
      />
      <ProfilMenu
        onOpenPlanning={() => navigate('/seances/planning')}
        onOpenBackup={() => setOpenSheet('backup')}
        onOpenTour={() => navigate('/onboarding')}
      />
      {openSheet === 'weight' && (
        <BodyWeightSheet
          bodyWeightKg={bodyWeightKg}
          history={history}
          onRecord={recordBodyWeight}
          onRemoveEntry={removeEntry}
          onClose={closeSheet}
        />
      )}
      {openSheet === 'backup' && (
        <BackupSheet backup={backup} memberSinceIso={memberSinceIso} onClose={closeSheet} />
      )}
    </main>
  )
}
