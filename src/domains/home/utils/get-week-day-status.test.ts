import { describe, expect, it } from 'vitest'
import { getWeekDayStatus } from './get-week-day-status'

const facts = { isDone: false, isTrainingDay: true, isPast: false, isBeforeProgram: false }

describe('getWeekDayStatus', () => {
  it('marque une séance enregistrée comme faite, même un jour de repos', () => {
    expect(getWeekDayStatus({ ...facts, isDone: true, isTrainingDay: false })).toBe('done')
  })

  it('distingue une séance à venir, manquée, ou antérieure au programme', () => {
    expect(getWeekDayStatus(facts)).toBe('scheduled')
    expect(getWeekDayStatus({ ...facts, isPast: true })).toBe('missed')
    expect(getWeekDayStatus({ ...facts, isPast: true, isBeforeProgram: true })).toBe('before-start')
  })

  it('ne compte jamais un jour de repos comme manqué', () => {
    expect(getWeekDayStatus({ ...facts, isTrainingDay: false, isPast: true })).toBe('rest')
  })
})
