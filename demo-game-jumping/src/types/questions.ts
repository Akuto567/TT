export interface QuizQuestion {
  id: string;
  prompt: string;
  answers: [string, string, string];
  correctAnswerIndex: number;
}
