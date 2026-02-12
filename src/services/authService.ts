import { mockFetch } from "./api";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedDate: string;
  interviewsCompleted: number;
}

const mockUser: User = {
  id: "user-1",
  name: "Alex Chen",
  email: "alex@example.com",
  avatar: "AC",
  joinedDate: "2025-01-15",
  interviewsCompleted: 24,
};

export const login = async (email: string, _password: string): Promise<User> => {
  return mockFetch({ ...mockUser, email }, 1000);
};

export const logout = async (): Promise<void> => {
  return mockFetch(undefined, 300);
};

export const getCurrentUser = async (): Promise<User | null> => {
  return mockFetch(mockUser, 300);
};
