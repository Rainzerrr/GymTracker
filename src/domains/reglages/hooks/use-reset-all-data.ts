// Efface tout ce que l'app a enregistré sur l'appareil, puis la relance comme au premier jour.
export const useResetAllData = () => {
  const resetAllData = () => {
    try {
      window.localStorage.clear()
      window.sessionStorage.clear()
    } catch {
      // Stockage indisponible (navigation privée, quota atteint) : rien à effacer.
    }

    window.location.href = '/'
  }

  return { resetAllData }
}
