export type ProfilHeaderProps = {
  displayName: string
  levelLabel: string
  // Avancement vers le niveau suivant, entre 0 et 1
  levelProgress: number
  onSaveName: (name: string) => void
  onOpenSettings: () => void
}
