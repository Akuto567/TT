import type { QuizQuestion } from '../types/questions';

export const questions: QuizQuestion[] = [
  {
    id: 'solar-system',
    prompt: 'Which planet is known as the Red Planet?',
    answers: ['Mars', 'Venus', 'Jupiter'],
    correctAnswerIndex: 0,
  },
  {
    id: 'math',
    prompt: 'What is 9 + 6?',
    answers: ['14', '16', '15'],
    correctAnswerIndex: 2,
  },
  {
    id: 'animals',
    prompt: 'Which animal can breathe underwater with gills?',
    answers: ['Dolphin', 'Fish', 'Frog'],
    correctAnswerIndex: 1,
  },
  {
    id: 'geography',
    prompt: 'Which is the largest ocean on Earth?',
    answers: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean'],
    correctAnswerIndex: 0,
  },
  {
    id: 'language',
    prompt: 'Which word is a verb?',
    answers: ['Run', 'Blue', 'Chair'],
    correctAnswerIndex: 0,
  },
  {
    id: 'technology',
    prompt: 'Which device is mainly used to click, drag, and point on a computer?',
    answers: ['Keyboard', 'Mouse', 'Printer'],
    correctAnswerIndex: 1,
  },
];
