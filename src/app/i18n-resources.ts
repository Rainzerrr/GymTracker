import i18n from '@shared/i18n/i18n'
import commonEn from '@shared/i18n/locales/en/common.json'
import commonFr from '@shared/i18n/locales/fr/common.json'
import homeEn from '@domains/home/translations/en.json'
import homeFr from '@domains/home/translations/fr.json'
import onboardingEn from '@domains/onboarding/translations/en.json'
import onboardingFr from '@domains/onboarding/translations/fr.json'
import profilEn from '@domains/profil/translations/en.json'
import profilFr from '@domains/profil/translations/fr.json'
import progressionEn from '@domains/progression/translations/en.json'
import progressionFr from '@domains/progression/translations/fr.json'
import reglagesEn from '@domains/reglages/translations/en.json'
import reglagesFr from '@domains/reglages/translations/fr.json'
import sampleDataEn from '@domains/sample-data/translations/en.json'
import sampleDataFr from '@domains/sample-data/translations/fr.json'
import seanceActiveEn from '@domains/seance-active/translations/en.json'
import seanceActiveFr from '@domains/seance-active/translations/fr.json'
import seancesEn from '@domains/seances/translations/en.json'
import exerciseNamesEn from '@domains/seances/translations/exercise-names.en.json'
import seancesFr from '@domains/seances/translations/fr.json'

const RESOURCES = {
  fr: {
    common: commonFr,
    home: homeFr,
    onboarding: onboardingFr,
    profil: profilFr,
    progression: progressionFr,
    reglages: reglagesFr,
    sampleData: sampleDataFr,
    seanceActive: seanceActiveFr,
    seances: seancesFr,
  },
  en: {
    common: commonEn,
    exerciseNames: exerciseNamesEn,
    home: homeEn,
    onboarding: onboardingEn,
    profil: profilEn,
    progression: progressionEn,
    reglages: reglagesEn,
    sampleData: sampleDataEn,
    seanceActive: seanceActiveEn,
    seances: seancesEn,
  },
}

Object.entries(RESOURCES).forEach(([language, namespaces]) =>
  Object.entries(namespaces).forEach(([namespace, translations]) =>
    i18n.addResourceBundle(language, namespace, translations),
  ),
)
