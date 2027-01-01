import { useTranslation } from 'react-i18next'
import type { PostureChecklistState } from '../../hooks/use-posture-checklist'
import { PostureChecklist } from '../../molecules/posture-checklist'
import './posture-routine.scss'

type PostureRoutineProps = Pick<PostureChecklistState, 'steps' | 'toggleStep'>

export const PostureRoutine = ({ steps, toggleStep }: PostureRoutineProps) => {
  const { t } = useTranslation('home')
  const doneCount = steps.filter(({ isDone }) => isDone).length

  return (
    <section className="posture-routine">
      <div className="posture-routine__header">
        <h2 className="posture-routine__title">{t('posture.title')}</h2>
        <span className="posture-routine__progress" aria-live="polite">
          {t('posture.progress', { done: doneCount, total: steps.length })}
        </span>
      </div>
      <PostureChecklist steps={steps} onToggleStep={toggleStep} />
    </section>
  )
}
