export interface STARAnalysis {
  situation: { score: number; feedback: string };
  task: { score: number; feedback: string };
  action: { score: number; feedback: string };
  result: { score: number; feedback: string };
  overall: number;
}

const starFeedback = {
  situation: {
    high: "Excellent context setting. You clearly described the scenario.",
    medium: "Good context, but could use more specific details about the environment.",
    low: "Try to set the scene more clearly. Describe who, what, when, and where.",
  },
  task: {
    high: "You clearly defined your role and the challenge you faced.",
    medium: "The task was mentioned but could be more specific about your responsibility.",
    low: "Be explicit about what was expected of you and the goal you needed to achieve.",
  },
  action: {
    high: "Great detail on the specific steps you took. Very actionable.",
    medium: "Good actions mentioned. Try to emphasize YOUR specific contributions more.",
    low: "Focus more on the specific actions YOU took, not the team's general approach.",
  },
  result: {
    high: "Strong quantifiable results. Great use of metrics and impact.",
    medium: "Results mentioned but could benefit from more measurable outcomes.",
    low: "Always try to include specific numbers, percentages, or measurable impact.",
  },
};

const getFeedback = (category: keyof typeof starFeedback, score: number): string => {
  if (score >= 8) return starFeedback[category].high;
  if (score >= 5) return starFeedback[category].medium;
  return starFeedback[category].low;
};

export const analyzeSTAR = (answer: string): STARAnalysis => {
  const length = answer.length;
  const hasNumbers = /\d+/.test(answer);
  const hasActionWords = /\b(I|my|led|created|built|designed|implemented|managed|developed)\b/i.test(answer);

  const situationScore = Math.min(10, Math.floor(3 + (length / 80) + (Math.random() * 3)));
  const taskScore = Math.min(10, Math.floor(2 + (length / 100) + (Math.random() * 4)));
  const actionScore = Math.min(10, Math.floor(hasActionWords ? 5 : 2) + Math.floor(Math.random() * 4));
  const resultScore = Math.min(10, Math.floor(hasNumbers ? 5 : 2) + Math.floor(Math.random() * 4));

  const overall = Math.round((situationScore + taskScore + actionScore + resultScore) / 4 * 10) / 10;

  return {
    situation: { score: situationScore, feedback: getFeedback("situation", situationScore) },
    task: { score: taskScore, feedback: getFeedback("task", taskScore) },
    action: { score: actionScore, feedback: getFeedback("action", actionScore) },
    result: { score: resultScore, feedback: getFeedback("result", resultScore) },
    overall,
  };
};
