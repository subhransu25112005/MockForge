import type { STARAnalysis } from "@/utils/starHelper";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface StarAnalysisCardProps {
  analysis: STARAnalysis;
}

const labels = ["Situation", "Task", "Action", "Result"] as const;
const keys: (keyof Omit<STARAnalysis, "overall">)[] = ["situation", "task", "action", "result"];

const StarAnalysisCard = ({ analysis }: StarAnalysisCardProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 0.1 }}
    className="rounded-xl border border-border bg-card p-6 shadow-card"
  >
    <div className="flex items-center gap-3 mb-5">
      <Star className="h-5 w-5 text-warning" />
      <h3 className="text-lg font-semibold text-foreground">STAR Analysis</h3>
      <span className="ml-auto text-sm font-semibold text-primary">{analysis.overall}/10</span>
    </div>

    <div className="space-y-4">
      {keys.map((key, i) => {
        const item = analysis[key];
        const color = item.score >= 8 ? "text-success" : item.score >= 5 ? "text-warning" : "text-destructive";
        return (
          <div key={key} className="p-3 rounded-lg bg-secondary/50">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-semibold text-foreground">{labels[i]}</span>
              <span className={`text-sm font-bold ${color}`}>{item.score}/10</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{item.feedback}</p>
          </div>
        );
      })}
    </div>
  </motion.div>
);

export default StarAnalysisCard;
