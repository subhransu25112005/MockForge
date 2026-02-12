import { useState } from "react";
import { Send } from "lucide-react";

interface AnswerInputProps {
  onSubmit: (answer: string) => void;
  disabled?: boolean;
}

const AnswerInput = ({ onSubmit, disabled }: AnswerInputProps) => {
  const [answer, setAnswer] = useState("");

  const handleSubmit = () => {
    if (answer.trim().length < 10) return;
    onSubmit(answer.trim());
    setAnswer("");
  };

  return (
    <div className="space-y-3">
      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        disabled={disabled}
        placeholder="Type your answer here... (Use the STAR method: Situation, Task, Action, Result)"
        className="w-full h-40 p-4 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none text-sm leading-relaxed"
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {answer.length} characters {answer.length < 10 && answer.length > 0 && "· Min 10 characters"}
        </span>
        <button
          onClick={handleSubmit}
          disabled={disabled || answer.trim().length < 10}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-primary text-primary-foreground font-semibold text-sm hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
        >
          <Send className="h-4 w-4" />
          Submit Answer
        </button>
      </div>
    </div>
  );
};

export default AnswerInput;
