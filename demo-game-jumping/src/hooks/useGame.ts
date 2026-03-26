import { useCallback, useEffect, useRef, useState } from 'react';
import { questions } from '../data/questions';
import type { AnswerResult, FeedbackState, GameState } from '../types/game';

const JUMP_DURATION_MS = 700;
const LAND_DURATION_MS = 480;
const EAT_DURATION_MS = 420;
const TRANSITION_DELAY_MS = JUMP_DURATION_MS + LAND_DURATION_MS + EAT_DURATION_MS;

const defaultFeedback: FeedbackState = {
  tone: 'neutral',
  message: 'Pick the lily pad with the correct answer.',
};

const initialState: GameState = {
  currentQuestionIndex: 0,
  score: 0,
  selectedAnswerIndex: null,
  selectedAnswerResult: null,
  hiddenBeeIndexes: [],
  frogAction: 'idle',
  status: 'playing',
  feedback: defaultFeedback,
};

export function useGame() {
  const [gameState, setGameState] = useState<GameState>(initialState);
  const timeoutRefs = useRef<number[]>([]);

  const clearPendingTimeouts = useCallback(() => {
    timeoutRefs.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    timeoutRefs.current = [];
  }, []);

  useEffect(() => clearPendingTimeouts, [clearPendingTimeouts]);

  const scheduleStep = useCallback((callback: () => void, delay: number) => {
    const timeoutId = window.setTimeout(() => {
      callback();
      timeoutRefs.current = timeoutRefs.current.filter((id) => id !== timeoutId);
    }, delay);

    timeoutRefs.current.push(timeoutId);
  }, []);

  const selectAnswer = useCallback((answerIndex: number) => {
    setGameState((currentState) => {
      if (currentState.status !== 'playing') {
        return currentState;
      }

      const currentQuestion = questions[currentState.currentQuestionIndex];
      const isCorrect = answerIndex === currentQuestion.correctAnswerIndex;
      const answerResult: AnswerResult = isCorrect ? 'correct' : 'incorrect';

      clearPendingTimeouts();

      scheduleStep(() => {
        setGameState((latestState) => ({
          ...latestState,
          frogAction: 'landing',
        }));
      }, JUMP_DURATION_MS);

      if (isCorrect) {
        scheduleStep(() => {
          setGameState((latestState) => ({
            ...latestState,
            frogAction: 'eating',
          }));
        }, JUMP_DURATION_MS + LAND_DURATION_MS);

        scheduleStep(() => {
          setGameState((latestState) => {
            const isLastQuestion = latestState.currentQuestionIndex === questions.length - 1;

            if (isLastQuestion) {
              return {
                ...latestState,
                score: latestState.score + 1,
                selectedAnswerIndex: null,
                selectedAnswerResult: null,
                hiddenBeeIndexes: [],
                frogAction: 'idle',
                status: 'finished',
                feedback: {
                  tone: 'success',
                  message: 'Splash! You completed the pond.',
                },
              };
            }

            return {
              ...latestState,
              currentQuestionIndex: latestState.currentQuestionIndex + 1,
              score: latestState.score + 1,
              selectedAnswerIndex: null,
              selectedAnswerResult: null,
              hiddenBeeIndexes: [],
              frogAction: 'idle',
              status: 'playing',
              feedback: defaultFeedback,
            };
          });
        }, TRANSITION_DELAY_MS);

        return {
          ...currentState,
          selectedAnswerIndex: answerIndex,
          selectedAnswerResult: answerResult,
          frogAction: 'jumping',
          status: 'transitioning',
          feedback: {
            tone: 'success',
            message: 'Correct! The frog jumps in for a snack.',
          },
        };
      }

      scheduleStep(() => {
        setGameState((latestState) => ({
          ...latestState,
          score: Math.max(0, latestState.score - 1),
          selectedAnswerIndex: null,
          selectedAnswerResult: null,
          hiddenBeeIndexes: latestState.hiddenBeeIndexes.includes(answerIndex)
            ? latestState.hiddenBeeIndexes
            : [...latestState.hiddenBeeIndexes, answerIndex],
          frogAction: 'idle',
          status: 'playing',
          feedback: {
            tone: 'error',
            message: 'Not quite. Try another lily pad.',
          },
        }));
      }, JUMP_DURATION_MS + LAND_DURATION_MS);

      return {
        ...currentState,
        selectedAnswerIndex: answerIndex,
        selectedAnswerResult: answerResult,
        frogAction: 'jumping',
        status: 'transitioning',
        feedback: {
          tone: 'error',
          message: 'Oops, that splash missed. Try again.',
        },
      };
    });
  }, [clearPendingTimeouts, scheduleStep]);

  const restartGame = useCallback(() => {
    clearPendingTimeouts();
    setGameState(initialState);
  }, [clearPendingTimeouts]);

  return {
    currentQuestion: questions[gameState.currentQuestionIndex] ?? null,
    currentQuestionNumber: gameState.currentQuestionIndex + 1,
    totalQuestions: questions.length,
    score: gameState.score,
    selectedAnswerIndex: gameState.selectedAnswerIndex,
    selectedAnswerResult: gameState.selectedAnswerResult,
    hiddenBeeIndexes: gameState.hiddenBeeIndexes,
    frogAction: gameState.frogAction,
    feedback: gameState.feedback,
    status: gameState.status,
    selectAnswer,
    restartGame,
  };
}
