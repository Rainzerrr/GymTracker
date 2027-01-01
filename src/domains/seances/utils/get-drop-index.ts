// Place visée par l'élément glissé : il passe devant un voisin quand son centre franchit le sien.
export const getDropIndex = (centers: number[], from: number, draggedCenter: number): number => {
  let target = from

  while (target < centers.length - 1 && draggedCenter > centers[target + 1]) target += 1
  while (target > 0 && draggedCenter < centers[target - 1]) target -= 1

  return target
}
