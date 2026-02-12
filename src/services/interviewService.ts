import { mockFetch } from "./api";
import type { Difficulty } from "@/utils/difficultyEngine";

export interface Question {
  id: string;
  text: string;
  category: string;
  difficulty: Difficulty;
  tips: string[];
}

const questionBank: Question[] = [
  {
    id: "q1",
    text: "Tell me about a time you led a team through a challenging project.",
    category: "Leadership",
    difficulty: "medium",
    tips: ["Use the STAR method", "Be specific about your role", "Mention measurable outcomes"],
  },
  {
    id: "q2",
    text: "Describe a situation where you had to resolve a conflict with a colleague.",
    category: "Communication",
    difficulty: "medium",
    tips: ["Focus on the resolution", "Show empathy", "Highlight what you learned"],
  },
  {
    id: "q3",
    text: "What is your greatest strength?",
    category: "Self-Assessment",
    difficulty: "easy",
    tips: ["Be genuine", "Give an example", "Relate it to the role"],
  },
  {
    id: "q4",
    text: "How do you handle tight deadlines and pressure?",
    category: "Problem Solving",
    difficulty: "easy",
    tips: ["Give a specific example", "Show your process", "Mention the outcome"],
  },
  {
    id: "q5",
    text: "Tell me about a time you failed and what you learned from it.",
    category: "Resilience",
    difficulty: "hard",
    tips: ["Be honest about the failure", "Focus on the learning", "Show growth"],
  },
  {
    id: "q6",
    text: "How would you design a system to handle millions of concurrent users?",
    category: "Technical",
    difficulty: "hard",
    tips: ["Think about scalability", "Mention specific technologies", "Consider trade-offs"],
  },
  {
    id: "q7",
    text: "Why do you want to work at this company?",
    category: "Motivation",
    difficulty: "easy",
    tips: ["Research the company", "Be specific", "Show enthusiasm"],
  },
  {
    id: "q8",
    text: "Describe a time you had to quickly learn a new technology to complete a project.",
    category: "Adaptability",
    difficulty: "medium",
    tips: ["Describe your learning approach", "Mention the technology", "Share the result"],
  },
  {
    id: "q9",
    text: "How do you prioritize competing tasks with equal urgency?",
    category: "Time Management",
    difficulty: "medium",
    tips: ["Explain your framework", "Give a real example", "Show decision-making"],
  },
  {
    id: "q10",
    text: "Tell me about a time you went above and beyond for a customer or stakeholder.",
    category: "Customer Focus",
    difficulty: "hard",
    tips: ["Quantify the impact", "Show initiative", "Explain your motivation"],
  },
];

export const getQuestions = async (difficulty?: Difficulty, count: number = 5): Promise<Question[]> => {
  let filtered = questionBank;
  if (difficulty) {
    filtered = questionBank.filter((q) => q.difficulty === difficulty);
  }
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return mockFetch(shuffled.slice(0, count), 500);
};

export const getQuestionById = async (id: string): Promise<Question | undefined> => {
  return mockFetch(questionBank.find((q) => q.id === id), 300);
};

export const getCategories = (): string[] => {
  return [...new Set(questionBank.map((q) => q.category))];
};
