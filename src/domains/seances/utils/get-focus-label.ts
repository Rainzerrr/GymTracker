import i18n from '@shared/i18n/i18n'

// Le type de séance est enregistré tel quel (« Push », « Lower »…) : seul l'affichage est traduit.
export const getFocusLabel = (focusLabel: string): string =>
  i18n.t(`focus.${focusLabel}`, { ns: 'seances', defaultValue: focusLabel })
