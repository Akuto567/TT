import './App.css';
import Game from './component/Game/Game';
import Result from './component/Result/Result';
import QuestionCard from './component/Question/Question';
import { useGame } from './hooks/useGame';

function App() {
  const {
    currentQuestion,
    totalQuestions,
    score,
    selectedAnswerIndex,
    selectedAnswerResult,
    hiddenBeeIndexes,
    frogAction,
    feedback,
    status,
    selectAnswer,
    restartGame,
  } = useGame();

  const isFinished = status === 'finished';

  return (
    <main className="app-shell">
      <div className="sky-glow sky-glow-left" />
      <div className="sky-glow sky-glow-right" />

      <section className="game-frame">
        <header className="game-header">
          <div>
            <p className="eyebrow">Frog Jump Quiz</p>
          </div>

          {!isFinished && (
            <div className="score-chip">
              Score <strong>{score}</strong> / {totalQuestions}
            </div>
          )}
        </header>

        {isFinished ? (
          <Result score={score} totalQuestions={totalQuestions} onRestart={restartGame} />
        ) : currentQuestion ? (
          <>
            <QuestionCard
              prompt={currentQuestion.prompt}
              feedback={feedback}
            />

            <Game
              answers={currentQuestion.answers}
              selectedAnswerIndex={selectedAnswerIndex}
              selectedAnswerResult={selectedAnswerResult}
              hiddenBeeIndexes={hiddenBeeIndexes}
              frogAction={frogAction}
              status={status}
              onSelectAnswer={selectAnswer}
            />
          </>
        ) : null}
      </section>
    </main>
  );
}

export default App;
