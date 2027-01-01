import i18n from '@shared/i18n/i18n'

// Le nom français du matériel sert de clé dans la bibliothèque : seul l'affichage est traduit.
export const getEquipmentLabel = (equipment: string): string =>
  i18n.t(`equipment.${equipment}`, { ns: 'seances', defaultValue: equipment })
