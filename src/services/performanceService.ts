import { mockFetch } from "./api";

export interface PerformanceData {
  radarData: { category: string; score: number; fullMark: number }[];
  weeklyScores: { day: string; score: number }[];
  categoryBreakdown: { name: string; value: number; color: string }[];
  recentSessions: {
    id: string;
    date: string;
    score: number;
    questionsAnswered: number;
    difficulty: string;
    duration: string;
  }[];
  strengths: string[];
  weaknesses: string[];
  heatmapData: { week: number; day: number; value: number }[];
}

const mockPerformance: PerformanceData = {
  radarData: [
    { category: "Leadership", score: 78, fullMark: 100 },
    { category: "Communication", score: 85, fullMark: 100 },
    { category: "Technical", score: 65, fullMark: 100 },
    { category: "Problem Solving", score: 72, fullMark: 100 },
    { category: "Adaptability", score: 80, fullMark: 100 },
    { category: "Resilience", score: 70, fullMark: 100 },
  ],
  weeklyScores: [
    { day: "Mon", score: 65 },
    { day: "Tue", score: 72 },
    { day: "Wed", score: 68 },
    { day: "Thu", score: 80 },
    { day: "Fri", score: 75 },
    { day: "Sat", score: 82 },
    { day: "Sun", score: 88 },
  ],
  categoryBreakdown: [
    { name: "Leadership", value: 78, color: "hsl(175, 80%, 50%)" },
    { name: "Communication", value: 85, color: "hsl(200, 80%, 55%)" },
    { name: "Technical", value: 65, color: "hsl(260, 60%, 60%)" },
    { name: "Problem Solving", value: 72, color: "hsl(38, 92%, 55%)" },
    { name: "Adaptability", value: 80, color: "hsl(145, 65%, 45%)" },
  ],
  recentSessions: [
    { id: "s1", date: "2025-02-10", score: 82, questionsAnswered: 5, difficulty: "Medium", duration: "18 min" },
    { id: "s2", date: "2025-02-08", score: 75, questionsAnswered: 5, difficulty: "Hard", duration: "22 min" },
    { id: "s3", date: "2025-02-06", score: 88, questionsAnswered: 5, difficulty: "Easy", duration: "12 min" },
    { id: "s4", date: "2025-02-04", score: 70, questionsAnswered: 5, difficulty: "Medium", duration: "20 min" },
    { id: "s5", date: "2025-02-01", score: 65, questionsAnswered: 5, difficulty: "Hard", duration: "25 min" },
  ],
  strengths: ["Clear communication", "Strong examples", "Good structure"],
  weaknesses: ["Quantifying results", "Technical depth", "Handling pressure questions"],
  heatmapData: Array.from({ length: 52 * 7 }, (_, i) => ({
    week: Math.floor(i / 7),
    day: i % 7,
    value: Math.random() > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0,
  })),
};

export const getPerformanceData = async (): Promise<PerformanceData> => {
  return mockFetch(mockPerformance, 600);
};
