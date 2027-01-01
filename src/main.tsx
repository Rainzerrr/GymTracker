import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/geist-sans/latin-400.css'
import '@fontsource/geist-sans/latin-500.css'
import '@fontsource/geist-sans/latin-600.css'
import '@app/i18n-resources'
import '@shared/styles/main.scss'
import { App } from '@app/app'

// Raccourci de développement : `?demo` charge les données d'exemple, `?demo=restore` les retire.
const applySampleRequest = async () => {
  const request = new URLSearchParams(window.location.search).get('demo')

  if (!import.meta.env.DEV || request === null) {
    return
  }

  const { restoreSavedData, writeSampleValues } =
    await import('@domains/sample-data/utils/sample-storage')
  const { buildSampleValues } = await import('@domains/sample-data/utils/build-sample-values')

  if (request === 'restore') {
    restoreSavedData(window.localStorage)
  } else {
    writeSampleValues(window.localStorage, buildSampleValues(new Date(), []))
  }

  window.history.replaceState(null, '', window.location.pathname)
}

void applySampleRequest().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
