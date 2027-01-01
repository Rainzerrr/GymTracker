import { toLocalDateKey } from '@shared/utils/date/to-local-date-key'
import { SAMPLE_FIRST_NAME, SAMPLE_WEEKS } from '../data/sample-sessions'
import { buildSampleLog } from './build-sample-log'
import { addDays, buildSamplePlan } from './build-sample-plan'
import { buildSampleWeighIns } from './build-sample-weigh-ins'
import { buildSampleWorkouts } from './build-sample-workouts'

const DAYS_PER_WEEK = 7

// Tout ce que l'app retrouverait dans le stockage après quelques mois d'utilisation, par clé.
export const buildSampleValues = (today: Date, notes: string[]): Record<string, unknown> => {
  const firstDay = addDays(today, -SAMPLE_WEEKS * DAYS_PER_WEEK)
  const weighIns = buildSampleWeighIns(today)

  return {
    'seances/sessions': buildSampleWorkouts(),
    'seances/week-plan': buildSamplePlan(today),
    'seances/plan-start': toLocalDateKey(firstDay),
    'seance-active/session-log': buildSampleLog(today, notes),
    'profil/display-name': SAMPLE_FIRST_NAME,
    'profil/first-seen': firstDay.toISOString(),
    'profil/body-weight': weighIns.at(-1)?.kg,
    'profil/body-weight-history': weighIns,
  }
}
