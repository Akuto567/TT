export type FeedbackTone = 'neutral' | 'success' | 'error';

export type GameStatus = 'playing' | 'transitioning' | 'finished';

export type AnswerResult = 'correct' | 'incorrect' | null;
export type FrogAction = 'idle' | 'jumping' | 'landing' | 'eating';

export interface FeedbackState {
  tone: FeedbackTone;
  message: string;
}

export interface GameState {
  currentQuestionIndex: number;
  score: number;
  selectedAnswerIndex: number | null;
  selectedAnswerResult: AnswerResult;
  hiddenBeeIndexes: number[];
  frogAction: FrogAction;
  status: GameStatus;
  feedback: FeedbackState;
}
