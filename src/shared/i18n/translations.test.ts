import { describe, expect, it } from 'vitest'
import onboardingEn from '@domains/onboarding/translations/en.json'
import onboardingFr from '@domains/onboarding/translations/fr.json'
import reglagesEn from '@domains/reglages/translations/en.json'
import reglagesFr from '@domains/reglages/translations/fr.json'
import seanceActiveEn from '@domains/seance-active/translations/en.json'
import seanceActiveFr from '@domains/seance-active/translations/fr.json'
import commonEn from './locales/en/common.json'
import commonFr from './locales/fr/common.json'

// À compléter avec chaque domaine dès que ses textes anglais sont prêts.
const NAMESPACES = {
  common: { fr: commonFr, en: commonEn },
  onboarding: { fr: onboardingFr, en: onboardingEn },
  reglages: { fr: reglagesFr, en: reglagesEn },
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
