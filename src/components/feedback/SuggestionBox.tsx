import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

interface SuggestionBoxProps {
  suggestions: string[];
}

const SuggestionBox = ({ suggestions }: SuggestionBoxProps) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className="rounded-xl border border-border bg-card p-6 shadow-card"
  >
    <div className="flex items-center gap-3 mb-4">
      <Lightbulb className="h-5 w-5 text-accent" />
      <h3 className="text-lg font-semibold text-foreground">Suggestions for Improvement</h3>
    </div>
    <ul className="space-y-2">
      {suggestions.map((s, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
          <span className="text-primary mt-0.5">→</span>
          {s}
        </li>
      ))}
    </ul>
  </motion.div>
);

export default SuggestionBox;
