export interface ScoreBreakdown {
  relevance: number;
  clarity: number;
  depth: number;
  structure: number;
  total: number;
  grade: string;
}

export const calculateScore = (answer: string): ScoreBreakdown => {
  const length = answer.length;
  const sentences = answer.split(/[.!?]+/).filter(Boolean).length;

  const relevance = Math.min(100, Math.floor(40 + (length / 10) + (Math.random() * 30)));
  const clarity = Math.min(100, Math.floor(30 + (sentences * 5) + (Math.random() * 30)));
  const depth = Math.min(100, Math.floor(20 + (length / 8) + (Math.random() * 30)));
  const structure = Math.min(100, Math.floor(35 + (sentences * 4) + (Math.random() * 25)));

  const total = Math.round((relevance + clarity + depth + structure) / 4);

  let grade = "F";
  if (total >= 90) grade = "A+";
  else if (total >= 85) grade = "A";
  else if (total >= 80) grade = "A-";
  else if (total >= 75) grade = "B+";
  else if (total >= 70) grade = "B";
  else if (total >= 65) grade = "B-";
  else if (total >= 60) grade = "C+";
  else if (total >= 50) grade = "C";
  else grade = "D";

  return { relevance, clarity, depth, structure, total, grade };
};
