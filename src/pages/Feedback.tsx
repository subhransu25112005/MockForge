import { useNavigate } from "react-router-dom";
import { useInterview } from "@/context/InterviewContext";
import ScoreCard from "@/components/feedback/ScoreCard";
import StarAnalysisCard from "@/components/feedback/StarAnalysisCard";
import SuggestionBox from "@/components/feedback/SuggestionBox";
import PerformanceSummary from "@/components/feedback/PerformanceSummary";
import { motion } from "framer-motion";
import { useState } from "react";

const suggestions = [
  "Try to quantify your results with specific numbers and metrics.",
  "Use more action verbs to describe your personal contributions.",
  "Set the scene more clearly at the start of each answer.",
  "Practice keeping answers under 2 minutes for conciseness.",
  "End with what you learned or how the experience shaped your approach.",
];

const Feedback = () => {
  const { answers } = useInterview();
  const navigate = useNavigate();
  const [viewIndex, setViewIndex] = useState(0);

  if (answers.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-semibold text-foreground mb-4">No feedback available</h2>
        <button onClick={() => navigate("/interview")} className="px-5 py-2.5 rounded-lg bg-gradient-primary text-primary-foreground font-semibold text-sm">
          Start a Session
        </button>
      </div>
    );
  }

  const current = answers[viewIndex];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Interview Feedback</h1>
          <div className="flex gap-2">
            <button onClick={() => navigate("/dashboard")} className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-secondary transition-colors">
              Dashboard
            </button>
            <button onClick={() => navigate("/performance")} className="px-4 py-2 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
              Performance
            </button>
          </div>
        </div>

        <PerformanceSummary answers={answers} />

        {/* Question selector */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {answers.map((_, i) => (
            <button
              key={i}
              onClick={() => setViewIndex(i)}
              className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                viewIndex === i ? "bg-primary/10 text-primary border border-primary/30" : "bg-secondary text-muted-foreground border border-border"
              }`}
            >
              Q{i + 1}
            </button>
          ))}
        </div>

        {/* Question & Answer */}
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-2">{current.question.text}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed bg-secondary/50 p-3 rounded-lg">
            {current.answer}
          </p>
        </div>

        {/* Score + STAR */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ScoreCard score={current.score} />
          <StarAnalysisCard analysis={current.starAnalysis} />
        </div>

        <SuggestionBox suggestions={suggestions} />
      </motion.div>
    </div>
  );
};

export default Feedback;
