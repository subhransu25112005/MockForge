import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useInterview } from "@/context/InterviewContext";
import QuestionCard from "@/components/interview/QuestionCard";
import AnswerInput from "@/components/interview/AnswerInput";
import Timer from "@/components/interview/Timer";
import { motion } from "framer-motion";

const InterviewSession = () => {
  const { questions, currentIndex, submitAnswer, nextQuestion, isComplete } = useInterview();
  const [submitted, setSubmitted] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const navigate = useNavigate();

  const handleTimeUpdate = useCallback((seconds: number) => {
    setTimeSpent(seconds);
  }, []);

  const handleSubmit = (answer: string) => {
    submitAnswer(answer, timeSpent);
    setSubmitted(true);
  };

  const handleNext = () => {
    nextQuestion();
    setSubmitted(false);
    if (isComplete) {
      navigate("/feedback");
    }
  };

  // Redirect if no questions loaded
  if (questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-semibold text-foreground mb-4">No session active</h2>
        <button
          onClick={() => navigate("/interview")}
          className="px-5 py-2.5 rounded-lg bg-gradient-primary text-primary-foreground font-semibold text-sm"
        >
          Start a Session
        </button>
      </div>
    );
  }

  // After last question submitted
  if (submitted && currentIndex >= questions.length - 1) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <h2 className="text-2xl font-bold text-foreground mb-3">Session Complete! 🎉</h2>
          <p className="text-muted-foreground mb-6">Let's see how you did.</p>
          <button
            onClick={() => navigate("/feedback")}
            className="px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            View Feedback
          </button>
        </motion.div>
      </div>
    );
  }

  const question = questions[currentIndex];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="h-1.5 flex-1 rounded-full bg-secondary overflow-hidden mr-4">
          <div
            className="h-full bg-gradient-primary transition-all duration-300"
            style={{ width: `${((currentIndex + (submitted ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
        <Timer isRunning={!submitted} onTimeUpdate={handleTimeUpdate} />
      </div>

      <div className="space-y-6">
        <QuestionCard question={question} index={currentIndex} total={questions.length} />

        {!submitted ? (
          <AnswerInput onSubmit={handleSubmit} />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-success text-sm mb-4">✓ Answer submitted</p>
            <button
              onClick={handleNext}
              className="px-6 py-2.5 rounded-lg bg-gradient-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Next Question →
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default InterviewSession;
