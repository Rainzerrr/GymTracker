import type { IconName } from '@shared/atoms/icon'
import type { ProgressTone } from '@shared/atoms/progress-ring'

export type OnboardingStepId =
  'intro' | 'ranks' | 'target' | 'level' | 'volume' | 'features' | 'start'

// Emplacement autour du pratiquant : un côté, une hauteur.
export type FloatSpot =
  'left-high' | 'left-middle' | 'left-low' | 'right-high' | 'right-middle' | 'right-low'

// Repère flottant : une icône, ou une jauge. Ses textes sont sous `<étape>.floats.<id>`.
export type OnboardingFloat = { id: string; spot: FloatSpot } & (
  { icon: IconName; tone?: ProgressTone } | { progress: number; figure?: string }
)

export type OnboardingStep = {
  id: OnboardingStepId
  // Fichier de public/images/athletes
  athlete: string
  floats: OnboardingFloat[]
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'intro',
    athlete: 'charge-disque',
    floats: [
      { id: 'rank', spot: 'left-high', icon: 'medal', tone: 'or' },
      { id: 'streak', spot: 'right-low', icon: 'flame' },
    ],
  },
  {
    id: 'ranks',
    athlete: 'shrug-barre',
    floats: [
      { id: 'platine', spot: 'left-high', icon: 'medal', tone: 'platine' },
      { id: 'or', spot: 'left-middle', icon: 'medal', tone: 'or' },
      { id: 'argent', spot: 'left-low', icon: 'medal', tone: 'argent' },
    ],
  },
  {
    id: 'target',
    athlete: 'curl-halteres-alterne',
    floats: [
      { id: 'last', spot: 'left-high', icon: 'undo' },
      { id: 'goal', spot: 'right-low', icon: 'chart', tone: 'accent' },
    ],
  },
  {
    id: 'level',
    athlete: 'ecarte-poulie-vis-a-vis',
    floats: [
      { id: 'level', spot: 'left-high', progress: 0.62, figure: '7' },
      { id: 'xp', spot: 'left-middle', icon: 'plus', tone: 'accent' },
      { id: 'streak', spot: 'right-low', icon: 'flame' },
    ],
  },
  {
    id: 'volume',
    athlete: 'tractions-pronation',
    floats: [
      { id: 'back', spot: 'left-high', progress: 1 },
      { id: 'biceps', spot: 'right-middle', progress: 0.75 },
      { id: 'legs', spot: 'left-low', progress: 0.5 },
    ],
  },
  {
    id: 'features',
    athlete: 'repos-serviette',
    floats: [
      { id: 'sessions', spot: 'left-high', icon: 'dumbbell' },
      { id: 'rest', spot: 'right-high', icon: 'timer' },
      { id: 'planning', spot: 'left-middle', icon: 'calendar' },
      { id: 'history', spot: 'right-middle', icon: 'chart' },
    ],
  },
  { id: 'start', athlete: 'curl-barre', floats: [] },
]
