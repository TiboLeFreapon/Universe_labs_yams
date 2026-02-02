export type ScoreCategory =
  // Section haute
  | 'as'
  | 'deux'
  | 'trois'
  | 'quatre'
  | 'cinq'
  | 'six'
  // Section basse
  | 'brelan'
  | 'carre'
  | 'full'
  | 'petiteSuite'
  | 'grandeSuite'
  | 'yams'
  | 'chance';

export interface PlayerScores {
  // Section haute
  as: number | null;
  deux: number | null;
  trois: number | null;
  quatre: number | null;
  cinq: number | null;
  six: number | null;
  // Section basse
  brelan: number | null;
  carre: number | null;
  full: number | null;
  petiteSuite: number | null;
  grandeSuite: number | null;
  yams: number | null;
  chance: number | null;
}

// Ordre des manches (une combinaison par manche)
export const ROUNDS_ORDER: ScoreCategory[] = [
  'as',
  'deux',
  'trois',
  'quatre',
  'cinq',
  'six',
  'brelan',
  'carre',
  'full',
  'petiteSuite',
  'grandeSuite',
  'yams',
  'chance',
];

// Choix prédéfinis pour la section haute (5 dés max)
// As: 0 à 5 | Deux: 0, 2, 4, 6, 8, 10 | etc.
export const UPPER_SECTION_CHOICES: Record<
  'as' | 'deux' | 'trois' | 'quatre' | 'cinq' | 'six',
  number[]
> = {
  as: [0, 1, 2, 3, 4, 5],
  deux: [0, 2, 4, 6, 8, 10],
  trois: [0, 3, 6, 9, 12, 15],
  quatre: [0, 4, 8, 12, 16, 20],
  cinq: [0, 5, 10, 15, 20, 25],
  six: [0, 6, 12, 18, 24, 30],
};

// Mode de jeu
export type GameMode = 'classic' | 'triple';

// Triple Yams : 3 colonnes par joueur
export type TripleColumnType = 'libre' | 'basEnHaut' | 'hautEnBas';

export interface TriplePlayerScores {
  libre: PlayerScores;
  basEnHaut: PlayerScores;
  hautEnBas: PlayerScores;
}

// Ordre de remplissage bas → haut (de Chance à As)
export const ROUNDS_ORDER_BOTTOM_UP: ScoreCategory[] = [...ROUNDS_ORDER].reverse();

// Prochaine case remplissable pour la colonne "bas en haut"
export function getNextFillableBasEnHaut(scores: PlayerScores): ScoreCategory | null {
  for (const cat of ROUNDS_ORDER_BOTTOM_UP) {
    if (scores[cat] === null) return cat;
  }
  return null;
}

// Prochaine case remplissable pour la colonne "haut en bas"
export function getNextFillableHautEnBas(scores: PlayerScores): ScoreCategory | null {
  for (const cat of ROUNDS_ORDER) {
    if (scores[cat] === null) return cat;
  }
  return null;
}

export const TRIPLE_COLUMN_LABELS: Record<TripleColumnType, string> = {
  libre: 'Libre',
  basEnHaut: 'Bas → Haut',
  hautEnBas: 'Haut → Bas',
};

// Labels des catégories
export const CATEGORY_LABELS: Record<ScoreCategory, string> = {
  as: 'As',
  deux: 'Deux',
  trois: 'Trois',
  quatre: 'Quatre',
  cinq: 'Cinq',
  six: 'Six',
  brelan: 'Brelan',
  carre: 'Carré',
  full: 'Full',
  petiteSuite: 'Petite suite',
  grandeSuite: 'Grande suite',
  yams: 'Yams',
  chance: 'Chance',
};
