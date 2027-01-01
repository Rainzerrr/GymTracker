import { useNavigate } from 'react-router-dom'
import { useStarterProgram } from '@domains/seances/hooks/use-starter-program'
import { useHomeOverview } from '../../hooks/use-home-overview'
import { DayOverview } from '../../organisms/day-overview'
import { WelcomeHero } from '../../organisms/welcome-hero'
import './home-page.scss'

export const HomePage = () => {
  const navigate = useNavigate()
  const overview = useHomeOverview()
  const { installStarterProgram } = useStarterProgram()

  return (
    <main className="home-page">
      {overview.hasNoSessions ? (
        <WelcomeHero
          onInstallStarter={installStarterProgram}
          onCreateSession={() => navigate('/seances/nouvelle')}
        />
      ) : (
        <DayOverview overview={overview} />
      )}
    </main>
  )
}
