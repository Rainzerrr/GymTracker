import { describe, expect, it } from 'vitest'
import onboardingEn from '@domains/onboarding/translations/en.json'
import onboardingFr from '@domains/onboarding/translations/fr.json'
import reglagesEn from '@domains/reglages/translations/en.json'
import reglagesFr from '@domains/reglages/translations/fr.json'
import sampleDataEn from '@domains/sample-data/translations/en.json'
import sampleDataFr from '@domains/sample-data/translations/fr.json'
import seanceActiveEn from '@domains/seance-active/translations/en.json'
import seanceActiveFr from '@domains/seance-active/translations/fr.json'
import homeEn from '@domains/home/translations/en.json'
import homeFr from '@domains/home/translations/fr.json'
import profilEn from '@domains/profil/translations/en.json'
import profilFr from '@domains/profil/translations/fr.json'
import seancesEn from '@domains/seances/translations/en.json'
import seancesFr from '@domains/seances/translations/fr.json'
import progressionEn from '@domains/progression/translations/en.json'
import progressionFr from '@domains/progression/translations/fr.json'
import commonEn from './locales/en/common.json'
import commonFr from './locales/fr/common.json'

const NAMESPACES = {
  progression: { fr: progressionFr, en: progressionEn },
  seances: { fr: seancesFr, en: seancesEn },
  profil: { fr: profilFr, en: profilEn },
  home: { fr: homeFr, en: homeEn },
  common: { fr: commonFr, en: commonEn },
  onboarding: { fr: onboardingFr, en: onboardingEn },
  reglages: { fr: reglagesFr, en: reglagesEn },
  sampleData: { fr: sampleDataFr, en: sampleDataEn },
  seanceActive: { fr: seanceActiveFr, en: seanceActiveEn },
}

const listTexts = (node: unknown, path = ''): [string, string][] =>
  typeof node === 'object' && node !== null
    ? Object.entries(node).flatMap(([key, child]) =>
        listTexts(child, path ? `${path}.${key}` : key),
      )
    : [[path, String(node)]]

const listKeys = (translations: object) =>
  listTexts(translations)
    .map(([key]) => key)
    .sort()

// « {{count}} » : une variable oubliée dans une langue laisserait un trou dans la phrase.
const listVariables = (translations: object) =>
  Object.fromEntries(
    listTexts(translations).map(([key, text]) => [key, (text.match(/{{\w+/g) ?? []).sort()]),
  )

describe.each(Object.entries(NAMESPACES))('textes « %s »', (_namespace, { fr, en }) => {
  it('a les mêmes clés en français et en anglais', () => {
    expect(listKeys(en)).toEqual(listKeys(fr))
  })

  it('utilise les mêmes variables dans les deux langues', () => {
    expect(listVariables(en)).toEqual(listVariables(fr))
  })

  it("n'a aucun texte vide", () => {
    const emptyKeys = [...listTexts(fr), ...listTexts(en)].filter(([, text]) => text.trim() === '')

    expect(emptyKeys).toEqual([])
  })
})
