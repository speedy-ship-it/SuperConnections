export type DifficultyLevel = 'yellow' | 'green' | 'blue' | 'purple';

export interface Category {
  id: string;
  title: string;
  words: string[];
  level: DifficultyLevel;
  color: string;
}

export interface Puzzle {
  id: number;
  categories: Category[];
}

export type GameStatus = 'playing' | 'won' | 'lost';

export interface GameState {
  remainingWords: string[];
  selectedWords: string[];
  solvedCategories: Category[];
  mistakes: number;
  gameStatus: GameStatus;
  message: string | null;
}
