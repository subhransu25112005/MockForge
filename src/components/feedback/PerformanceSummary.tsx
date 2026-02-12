import type { AnswerRecord } from "@/context/InterviewContext";
import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";

interface PerformanceSummaryProps {
  answers: AnswerRecord[];
}

const PerformanceSummary = ({ answers }: PerformanceSummaryProps) => {
  const avgScore = Math.round(answers.reduce((sum, a) => sum + a.score.total, 0) / answers.length);
  const avgStar = (answers.reduce((sum, a) => sum + a.starAnalysis.overall, 0) / answers.length).toFixed(1);
  const totalTime = answers.reduce((sum, a) => sum + a.timeSpent, 0);
  const mins = Math.floor(totalTime / 60);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border bg-card p-6 shadow-card"
    >
      <div className="flex items-center gap-3 mb-5">
        <BarChart3 className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Session Summary</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Avg Score", value: `${avgScore}%`, color: "text-primary" },
          { label: "STAR Rating", value: `${avgStar}/10`, color: "text-warning" },
          { label: "Questions", value: answers.length, color: "text-accent" },
          { label: "Total Time", value: `${mins}m`, color: "text-success" },
        ].map((stat) => (
          <div key={stat.label} className="text-center p-3 rounded-lg bg-secondary/50">
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default PerformanceSummary;
