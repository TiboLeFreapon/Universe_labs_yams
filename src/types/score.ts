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
