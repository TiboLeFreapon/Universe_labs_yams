// Palette de couleurs pour les joueurs
const PLAYER_COLORS = [
  '#4A90E2', // Bleu (couleur actuelle)
  '#E24A4A', // Rouge
  '#4AE24A', // Vert
  '#E2E24A', // Jaune
  '#E24AE2', // Magenta
  '#4AE2E2', // Cyan
  '#E2A44A', // Orange
  '#A44AE2', // Violet
  '#4AA4E2', // Bleu clair
  '#E2A4A4', // Rose
];

/**
 * Retourne la couleur associée à un joueur basée sur son index
 * @param playerIndex Index du joueur (0-based)
 * @returns Couleur hexadécimale
 */
export function getPlayerColor(playerIndex: number): string {
  return PLAYER_COLORS[playerIndex % PLAYER_COLORS.length];
}

/**
 * Retourne une version plus claire de la couleur pour les backgrounds
 * @param color Couleur hexadécimale
 * @returns Couleur hexadécimale plus claire
 */
export function getLightColor(color: string): string {
  // Convertir hex en RGB
  const hex = color.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  // Mélanger avec blanc (240, 240, 240) pour obtenir une version plus claire
  // Ratio: 20% couleur originale, 80% blanc
  const lightR = Math.round(r * 0.2 + 240 * 0.8);
  const lightG = Math.round(g * 0.2 + 240 * 0.8);
  const lightB = Math.round(b * 0.2 + 240 * 0.8);
  
  // Convertir en hex
  return `#${lightR.toString(16).padStart(2, '0')}${lightG.toString(16).padStart(2, '0')}${lightB.toString(16).padStart(2, '0')}`;
}
