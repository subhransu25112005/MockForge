// Simulated API delay
export const simulateDelay = (ms: number = 800): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Mock API wrapper
export const mockFetch = async <T>(data: T, delay: number = 800): Promise<T> => {
  await simulateDelay(delay);
  return data;
};
