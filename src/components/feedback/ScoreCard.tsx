import type { ScoreBreakdown } from "@/utils/scoreCalculator";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

interface ScoreCardProps {
  score: ScoreBreakdown;
}

const ScoreCard = ({ score }: ScoreCardProps) => {
  const gradeColor = score.total >= 80 ? "text-success" : score.total >= 60 ? "text-warning" : "text-destructive";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-xl border border-border bg-card p-6 shadow-card"
    >
      <div className="flex items-center gap-3 mb-5">
        <Trophy className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Score Breakdown</h3>
      </div>

      <div className="flex items-center justify-center mb-6">
        <div className="text-center">
          <div className={`text-5xl font-bold ${gradeColor}`}>{score.grade}</div>
          <div className="text-2xl font-semibold text-foreground mt-1">{score.total}/100</div>
        </div>
      </div>

      <div className="space-y-3">
        {(["relevance", "clarity", "depth", "structure"] as const).map((key) => (
          <div key={key}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-muted-foreground capitalize">{key}</span>
              <span className="text-foreground font-medium">{score[key]}%</span>
            </div>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${score[key]}%` }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-full rounded-full bg-gradient-primary"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ScoreCard;
