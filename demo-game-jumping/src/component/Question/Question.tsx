import type { FeedbackState } from '../../types/game';

interface QuestionProps {
  prompt: string;
  feedback: FeedbackState;
}

function QuestionCard({
  prompt,
  feedback,
}: QuestionProps) {
  return (
    <section className="question-card">
      <h2 className="question-title">{prompt}</h2>

      <p className={`feedback-pill feedback-${feedback.tone}`} aria-live="polite">
        {feedback.message}
      </p>
    </section>
  );
}

export default QuestionCard;
