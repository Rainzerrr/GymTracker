import { HomePage } from '@domains/home/pages/home-page'
import { OnboardingPage } from '@domains/onboarding/pages/onboarding-page'
import { ProfilPage } from '@domains/profil/pages/profil-page'
import { ExerciseCurvePage } from '@domains/progression/pages/exercise-curve-page'
import { ProgressionPage } from '@domains/progression/pages/progression-page'
import { SessionHistoryDetailPage } from '@domains/progression/pages/session-history-detail-page'
import { RankDetailPage } from '@domains/progression/pages/rank-detail-page'
import { SettingsPage } from '@domains/reglages/pages/settings-page'
import { ActiveSessionPage } from '@domains/seance-active/pages/active-session-page'
import { SessionLogPage } from '@domains/seance-active/pages/session-log-page'
import { SessionRecapPage } from '@domains/seance-active/pages/session-recap-page'
import { ExerciseConfigPage } from '@domains/seances/pages/exercise-config-page'
import { ExercisePickerPage } from '@domains/seances/pages/exercise-picker-page'
import { SeancesPage } from '@domains/seances/pages/seances-page'
import { SessionBuilderPage } from '@domains/seances/pages/session-builder-page'
import { WeekPlanPage } from '@domains/seances/pages/week-plan-page'
import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './layout/app-layout'
import { NotFoundPage } from './error/not-found-page'
import { RouteErrorPage } from './error/route-error-page'
import { RootLayout } from './layout/root-layout'

export const appRouter = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/seances', element: <SeancesPage /> },
          { path: '/progression', element: <ProgressionPage view="sessions" /> },
          { path: '/progression/courbes', element: <ProgressionPage view="curves" /> },
          { path: '/progression/courbes/:exerciseId', element: <ExerciseCurvePage /> },
          { path: '/progression/rangs', element: <ProgressionPage view="ranks" /> },
          { path: '/progression/volume', element: <ProgressionPage view="volume" /> },
          { path: '/profil', element: <ProfilPage /> },
        ],
      },
      { path: '/onboarding', element: <OnboardingPage /> },
      { path: '/profil/reglages', element: <SettingsPage /> },
      { path: '/progression/seances/:entryId', element: <SessionHistoryDetailPage /> },
      { path: '/progression/rangs/:category/:itemId', element: <RankDetailPage /> },
      { path: '/seances/planning', element: <WeekPlanPage /> },
      { path: '/seances/exercices', element: <ExercisePickerPage /> },
      { path: '/seances/exercices/:libraryExerciseId/configurer', element: <ExerciseConfigPage /> },
      { path: '/seances/:sessionId', element: <SessionBuilderPage /> },
      { path: '/seance-active/:sessionId', element: <ActiveSessionPage /> },
      { path: '/seance-log/:sessionId', element: <SessionLogPage /> },
      { path: '/seance-recap', element: <SessionRecapPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
