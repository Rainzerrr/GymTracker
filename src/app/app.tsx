import { useState } from 'react'
import { RouterProvider } from 'react-router-dom'
import { appRouter } from './app-router'
import { useAppLanguage } from './use-app-language'
import { AppSplash } from './splash/app-splash'

export const App = () => {
  const language = useAppLanguage()
  const [showSplash, setShowSplash] = useState(true)

  return (
    <>
      <RouterProvider key={language} router={appRouter} />
      {showSplash && <AppSplash onFinish={() => setShowSplash(false)} />}
    </>
  )
}
