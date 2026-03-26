interface ResultProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

function Result({ score, totalQuestions, onRestart }: ResultProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <section className="result-card">
      <p className="eyebrow">You reached the finish pond</p>
      <h2>Quiz complete</h2>
      <p className="result-score">
        {score} / {totalQuestions}
      </p>
      <p className="result-copy">
        {percentage === 100
          ? 'Perfect jumps. This frog is unstoppable.'
          : percentage >= 60
            ? 'Nice run. A few more leaps and you will master the pond.'
            : 'Good try. Hop back in and beat your score.'}
      </p>
      <button type="button" className="restart-button" onClick={onRestart}>
        Play again
      </button>
    </section>
  );
}

export default Result;
