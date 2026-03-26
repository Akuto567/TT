import type { AnswerResult, FrogAction, GameStatus } from '../../types/game';

interface GameProps {
  answers: [string, string, string];
  selectedAnswerIndex: number | null;
  selectedAnswerResult: AnswerResult;
  hiddenBeeIndexes: number[];
  frogAction: FrogAction;
  status: GameStatus;
  onSelectAnswer: (index: number) => void;
}

const lilyLabels = ['Left lily', 'Center lily', 'Right lily'];
const frogImagePath = '/assets/images/frog.svg';
const beeImagePath = '/assets/images/flybee.svg';

function Game({
  answers,
  selectedAnswerIndex,
  selectedAnswerResult,
  hiddenBeeIndexes,
  frogAction,
  status,
  onSelectAnswer,
}: GameProps) {
  const isLocked = status === 'transitioning';
  const frogColumn = selectedAnswerIndex ?? 1;
  const frogStateClass = selectedAnswerIndex === null ? 'frog-at-start' : 'frog-at-leaf';

  return (
    <section className="board-section" aria-label="Answer board">
      <div className="frog-overlay" aria-hidden="true">
        <span
          className={`frog-traveler frog-col-${frogColumn} ${frogStateClass} ${
            status === 'transitioning' ? 'frog-sliding' : ''
          }`}
        >
          <img className={`frog-avatar frog-${frogAction}`} src={frogImagePath} alt="" />
        </span>
      </div>

      <div className="platform-grid">
        {answers.map((answer, index) => {
          const isSelected = selectedAnswerIndex === index;
          const insectClass =
            isSelected && selectedAnswerResult === 'correct'
              ? 'leaf-insect leaf-insect-eaten'
              : isSelected && selectedAnswerResult === 'incorrect'
                ? 'leaf-insect leaf-insect-fly-away'
                : hiddenBeeIndexes.includes(index)
                  ? 'leaf-insect leaf-insect-hidden'
                : 'leaf-insect';

          return (
            <button
              key={answer}
              type="button"
              className={`answer-platform ${isSelected ? 'answer-platform-selected' : ''}`}
              onClick={() => onSelectAnswer(index)}
              disabled={isLocked}
              aria-label={`${lilyLabels[index]}: ${answer}`}
            >
              <span className="frog-placeholder" aria-hidden="true" />
              <span className="lotus-leaf" aria-hidden="true">
                <span className="platform-text">{answer}</span>
                <span className={insectClass}>
                  <img className="leaf-insect-image" src={beeImagePath} alt="" />
                </span>
                <span className="lotus-shadow" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="water-ripples" aria-hidden="true">
        <span className="water-ripple" />
        <span className="water-ripple" />
        <span className="water-ripple" />
      </div>
    </section>
  );
}

export default Game;
