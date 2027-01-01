import type { BodyWeightEntry } from '@domains/profil/utils/body-weight-history'
import { SAMPLE_START_WEIGHT_KG, SAMPLE_WEEKS } from '../data/sample-sessions'
import { addDays } from './build-sample-plan'

const DAYS_PER_WEEK = 7
const LOSS_PER_WEEK_KG = 0.25
// Le poids varie d'une pesée à l'autre, même quand la tendance baisse.
const DAILY_VARIATIONS_KG = [0, 0.4, -0.3, 0.2, -0.1]

const roundToTenth = (value: number) => Math.round(value * 10) / 10

// Une pesée par semaine, le matin, la dernière datant d'hier.
export const buildSampleWeighIns = (today: Date): BodyWeightEntry[] =>
  Array.from({ length: SAMPLE_WEEKS }, (_unused, week) => {
    const recordedAt = addDays(today, (week + 1 - SAMPLE_WEEKS) * DAYS_PER_WEEK - 1)
    recordedAt.setHours(8, 10, 0, 0)
    const variation = DAILY_VARIATIONS_KG[week % DAILY_VARIATIONS_KG.length]

    return {
      recordedAt: recordedAt.toISOString(),
      kg: roundToTenth(SAMPLE_START_WEIGHT_KG - week * LOSS_PER_WEEK_KG + variation),
    }
  })
