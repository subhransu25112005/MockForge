import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useInterview } from "@/context/InterviewContext";
import { getQuestions } from "@/services/interviewService";
import type { Difficulty } from "@/utils/difficultyEngine";
import { motion } from "framer-motion";
import { Brain, Loader2 } from "lucide-react";
import DifficultyBadge from "@/components/interview/DifficultyBadge";

const difficulties: Difficulty[] = ["easy", "medium", "hard"];

const InterviewMode = () => {
  const [selected, setSelected] = useState<Difficulty>("medium");
  const [questionCount, setQuestionCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const { setQuestions, resetInterview } = useInterview();
  const navigate = useNavigate();

  const startInterview = async () => {
    setLoading(true);
    resetInterview();
    const questions = await getQuestions(selected, questionCount);
    setQuestions(questions);
    navigate("/session");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
        <div className="text-center">
          <Brain className="h-12 w-12 text-primary mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-foreground">Start a Practice Session</h1>
          <p className="text-muted-foreground mt-2">Configure your interview and start practicing</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-6">
          {/* Difficulty */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">Difficulty Level</label>
            <div className="flex gap-3">
              {difficulties.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelected(d)}
                  className={`flex-1 py-3 rounded-lg border text-sm font-medium transition-all ${
                    selected === d
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-secondary text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  <DifficultyBadge difficulty={d} />
                </button>
              ))}
            </div>
          </div>

          {/* Question count */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Number of Questions: <span className="text-primary">{questionCount}</span>
            </label>
            <input
              type="range"
              min={3}
              max={10}
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>3</span><span>10</span>
            </div>
          </div>

          {/* Start */}
          <button
            onClick={startInterview}
            disabled={loading}
            className="w-full py-3 rounded-lg bg-gradient-primary text-primary-foreground font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Begin Interview"}
          </button>
        </div>

        <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 text-xs text-muted-foreground text-center">
          Difficulty adapts based on your performance. Answer well to face harder questions!
        </div>
      </motion.div>
    </div>
  );
};

export default InterviewMode;
