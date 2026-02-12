export type Difficulty = "easy" | "medium" | "hard";

export interface DifficultyState {
  current: Difficulty;
  streak: number;
  totalCorrect: number;
  totalAttempted: number;
}

export const getNextDifficulty = (state: DifficultyState): Difficulty => {
  const { current, streak } = state;

  if (streak >= 3) {
    if (current === "easy") return "medium";
    if (current === "medium") return "hard";
    return "hard";
  }

  if (streak <= -2) {
    if (current === "hard") return "medium";
    if (current === "medium") return "easy";
    return "easy";
  }

  return current;
};

export const getDifficultyColor = (difficulty: Difficulty): string => {
  switch (difficulty) {
    case "easy": return "text-success";
    case "medium": return "text-warning";
    case "hard": return "text-destructive";
  }
};

export const getDifficultyLabel = (difficulty: Difficulty): string => {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
};
