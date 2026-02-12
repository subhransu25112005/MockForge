import type { Difficulty } from "@/utils/difficultyEngine";
import { getDifficultyLabel } from "@/utils/difficultyEngine";

interface DifficultyBadgeProps {
  difficulty: Difficulty;
}

const colorMap: Record<Difficulty, string> = {
  easy: "bg-success/15 text-success border-success/30",
  medium: "bg-warning/15 text-warning border-warning/30",
  hard: "bg-destructive/15 text-destructive border-destructive/30",
};

const DifficultyBadge = ({ difficulty }: DifficultyBadgeProps) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorMap[difficulty]}`}>
    {getDifficultyLabel(difficulty)}
  </span>
);

export default DifficultyBadge;
