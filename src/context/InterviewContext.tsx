import React, { createContext, useContext, useState, useCallback } from "react";
import type { Question } from "@/services/interviewService";
import type { Difficulty, DifficultyState } from "@/utils/difficultyEngine";
import { getNextDifficulty } from "@/utils/difficultyEngine";
import { analyzeSTAR, type STARAnalysis } from "@/utils/starHelper";
import { calculateScore, type ScoreBreakdown } from "@/utils/scoreCalculator";

export interface AnswerRecord {
  question: Question;
  answer: string;
  score: ScoreBreakdown;
  starAnalysis: STARAnalysis;
  timeSpent: number;
}

interface InterviewContextType {
  questions: Question[];
  currentIndex: number;
  answers: AnswerRecord[];
  difficulty: DifficultyState;
  isComplete: boolean;
  setQuestions: (questions: Question[]) => void;
  submitAnswer: (answer: string, timeSpent: number) => void;
  nextQuestion: () => void;
  resetInterview: () => void;
}

const InterviewContext = createContext<InterviewContextType | undefined>(undefined);

export const InterviewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [difficulty, setDifficulty] = useState<DifficultyState>({
    current: "medium",
    streak: 0,
    totalCorrect: 0,
    totalAttempted: 0,
  });
  const [isComplete, setIsComplete] = useState(false);

  const submitAnswer = useCallback((answer: string, timeSpent: number) => {
    const question = questions[currentIndex];
    if (!question) return;

    const score = calculateScore(answer);
    const starAnalysis = analyzeSTAR(answer);

    const record: AnswerRecord = { question, answer, score, starAnalysis, timeSpent };
    setAnswers((prev) => [...prev, record]);

    const isGood = score.total >= 70;
    setDifficulty((prev) => {
      const newStreak = isGood ? prev.streak + 1 : prev.streak - 1;
      const newState: DifficultyState = {
        current: getNextDifficulty({ ...prev, streak: newStreak }),
        streak: newStreak,
        totalCorrect: prev.totalCorrect + (isGood ? 1 : 0),
        totalAttempted: prev.totalAttempted + 1,
      };
      return newState;
    });
  }, [questions, currentIndex]);

  const nextQuestion = useCallback(() => {
    if (currentIndex >= questions.length - 1) {
      setIsComplete(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, questions.length]);

  const resetInterview = useCallback(() => {
    setQuestions([]);
    setCurrentIndex(0);
    setAnswers([]);
    setIsComplete(false);
    setDifficulty({ current: "medium", streak: 0, totalCorrect: 0, totalAttempted: 0 });
  }, []);

  return (
    <InterviewContext.Provider
      value={{ questions, currentIndex, answers, difficulty, isComplete, setQuestions, submitAnswer, nextQuestion, resetInterview }}
    >
      {children}
    </InterviewContext.Provider>
  );
};

export const useInterview = (): InterviewContextType => {
  const ctx = useContext(InterviewContext);
  if (!ctx) throw new Error("useInterview must be used within InterviewProvider");
  return ctx;
};
