import type { Question } from "@/services/interviewService";
import DifficultyBadge from "./DifficultyBadge";
import { Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

interface QuestionCardProps {
  question: Question;
  index: number;
  total: number;
}

const QuestionCard = ({ question, index, total }: QuestionCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-xl border border-border bg-card p-6 shadow-card"
  >
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <span className="text-xs text-muted-foreground font-mono">
          Question {index + 1}/{total}
        </span>
        <DifficultyBadge difficulty={question.difficulty} />
      </div>
      <span className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
        {question.category}
      </span>
    </div>

    <h2 className="text-xl font-semibold text-foreground mb-5 leading-relaxed">
      {question.text}
    </h2>

    <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/10">
      <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" />
      <div className="text-xs text-muted-foreground space-y-1">
        {question.tips.map((tip, i) => (
          <p key={i}>• {tip}</p>
        ))}
      </div>
    </div>
  </motion.div>
);

export default QuestionCard;
