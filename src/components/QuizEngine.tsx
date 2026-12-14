
import { useMemo, useState } from 'react';
import { questions, type Question } from '../data/questions';

interface QuizEngineProps {
  category: string;
  onExit: () => void;
}

function QuizEngine({ category, onExit }: QuizEngineProps) {
  const quizQuestions = useMemo(
    () => {
      const filtered = questions.filter(
        (question) => question.category === category
      );

      return [...filtered].sort(() => Math.random() - 0.5);
    },
    [category]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [validated, setValidated] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentQuestion: Question | undefined =
    quizQuestions[currentIndex];

  function selectAnswer(index: number) {
    if (validated) return;

    if (currentQuestion?.type === 'multiple') {
      setSelectedAnswers((previous) =>
        previous.includes(index)
          ? previous.filter((answer) => answer !== index)
          : [...previous, index]
      );
    } else {
      setSelectedAnswers([index]);
    }
  }

  function validateAnswer() {
    if (!currentQuestion || selectedAnswers.length === 0) return;

    const correct =
      selectedAnswers.length === currentQuestion.correctAnswers.length &&
      selectedAnswers.every((answer) =>
        currentQuestion.correctAnswers.includes(answer)
      );

    if (correct) {
      setScore((previous) => previous + currentQuestion.points);
    }

    setValidated(true);
  }

  function nextQuestion() {
    if (currentIndex + 1 >= quizQuestions.length) {
      setFinished(true);
      return;
    }

    setCurrentIndex((previous) => previous + 1);
    setSelectedAnswers([]);
    setValidated(false);
  }

  if (quizQuestions.length === 0) {
    return (
      <section className="quiz-screen">
        <h2>Aucune question disponible</h2>
        <p>Cette catégorie sera bientôt enrichie.</p>
        <button onClick={onExit}>Retour</button>
      </section>
    );
  }

  if (finished) {
    return (
      <section className="quiz-screen">
        <div className="quiz-result">
          <span className="result-emoji">🏆</span>
          <h2>Bravo, champion !</h2>
          <p>Tu as terminé cette partie.</p>
          <div className="final-score">{score} XP</div>
          <p>
            {quizQuestions.length} question(s) jouée(s)
          </p>
          <button className="quiz-primary-button" onClick={onExit}>
            Retour à l'accueil
          </button>
        </div>
      </section>
    );
  }

  const correct =
    currentQuestion.correctAnswers.length === selectedAnswers.length &&
    selectedAnswers.every((answer) =>
      currentQuestion.correctAnswers.includes(answer)
    );

  return (
    <section className="quiz-screen">
      <div className="quiz-topbar">
        <button className="quiz-back-button" onClick={onExit}>
          ← Quitter
        </button>
        <span className="quiz-counter">
          Question {currentIndex + 1}/{quizQuestions.length}
        </span>
      </div>

      <div className="quiz-progress">
        <div
          className="quiz-progress-fill"
          style={{
            width: `${((currentIndex + 1) / quizQuestions.length) * 100}%`
          }}
        />
      </div>

      <div className="quiz-question-card">
        <span className="quiz-category">{category}</span>

        <h2>{currentQuestion.question}</h2>

        {currentQuestion.type === 'multiple' && (
          <p className="quiz-hint">
            Plusieurs réponses sont possibles.
          </p>
        )}

        <div className="quiz-answers">
          {currentQuestion.answers.map((answer, index) => {
            const isSelected = selectedAnswers.includes(index);
            const isCorrect = currentQuestion.correctAnswers.includes(index);

            let answerClass = '';

            if (validated && isCorrect) {
              answerClass = 'answer-correct';
            } else if (validated && isSelected && !isCorrect) {
              answerClass = 'answer-wrong';
            } else if (isSelected) {
              answerClass = 'answer-selected';
            }

            return (
              <button
                key={`${currentQuestion.id}-${index}`}
                className={`quiz-answer ${answerClass}`}
                onClick={() => selectAnswer(index)}
                disabled={validated}
              >
                <span className="answer-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{answer}</span>
                {validated && isCorrect && <span>✓</span>}
                {validated && isSelected && !isCorrect && <span>✕</span>}
              </button>
            );
          })}
        </div>
      </div>

      {validated && (
        <div className={`quiz-explanation ${correct ? 'success' : 'error'}`}>
          <strong>
            {correct ? 'Bonne réponse !' : 'Pas tout à fait !'}
          </strong>
          <p>{currentQuestion.explanation}</p>
          <small>
            {correct ? `+${currentQuestion.points} XP` : '0 XP'}
          </small>
        </div>
      )}

      {!validated ? (
        <button
          className="quiz-primary-button"
          onClick={validateAnswer}
          disabled={selectedAnswers.length === 0}
        >
          Valider ma réponse
        </button>
      ) : (
        <button className="quiz-primary-button" onClick={nextQuestion}>
          {currentIndex + 1 === quizQuestions.length
            ? 'Voir mon résultat'
            : 'Question suivante →'}
        </button>
      )}
    </section>
  );
}

export default QuizEngine;
                                
