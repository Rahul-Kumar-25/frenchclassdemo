"use client";

import { useState } from "react";
import { QUIZ_QUESTIONS, QUIZ_RESULTS, whatsappUrl } from "@/data/vedaverba";

export function LevelQuiz() {
  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const total = QUIZ_QUESTIONS.length;
  const isDone = started && questionIndex >= total;

  const handleStart = () => {
    setStarted(true);
    setQuestionIndex(0);
    setScore(0);
  };

  const handleAnswer = (optionIndex: number) => {
    if (optionIndex === QUIZ_QUESTIONS[questionIndex].correctIndex) {
      setScore((prev) => prev + 1);
    }
    setQuestionIndex((prev) => prev + 1);
  };

  const handleRetake = () => {
    setStarted(false);
    setQuestionIndex(0);
    setScore(0);
  };

  if (!started) {
    return (
      <div className="qcard" id="quiz" aria-live="polite">
        <h3>Ready to find your level?</h3>
        <p>
          There are 12 multiple-choice questions, from easy to challenging. Choose
          your best answer and do not worry if you are unsure.
        </p>
        <button
          type="button"
          className="btn p"
          onClick={handleStart}
          style={{ border: 0, cursor: "pointer", font: "inherit", fontWeight: 700 }}
        >
          Start the check
        </button>
      </div>
    );
  }

  if (isDone) {
    const result =
      QUIZ_RESULTS.find((band) => score >= band.min && score <= band.max) ??
      QUIZ_RESULTS[0];

    return (
      <div className="qcard" id="quiz" aria-live="polite">
        <p className="qn">
          Your score: {score} out of {total}
        </p>
        <div className="big">{result.level}</div>
        <h3>{result.label} level</h3>
        <p>{result.summary}</p>
        <p>
          <strong>Recommended:</strong> {result.recommended}
        </p>
        <p className="muted" style={{ fontSize: ".95rem" }}>
          This is an indicative result. Book a free demo class and we will
          confirm your exact level.
        </p>
        <a
          className="btn p"
          href={whatsappUrl(
            `Hello, my French level check result is ${result.level}. I would like to book a free demo class.`
          )}
          target="_blank"
          rel="noopener"
        >
          Book my free demo class
        </a>
        <button
          type="button"
          className="btn s"
          onClick={handleRetake}
          style={{
            background: "none",
            cursor: "pointer",
            font: "inherit",
            fontWeight: 700,
          }}
        >
          Retake
        </button>
      </div>
    );
  }

  const currentQuestion = QUIZ_QUESTIONS[questionIndex];

  return (
    <div className="qcard" id="quiz" aria-live="polite">
      <p className="qn">
        Question {questionIndex + 1} of {total}
      </p>
      <div className="bar2">
        <span style={{ width: `${(questionIndex / total) * 100}%` }} />
      </div>
      <h3 className="qt">{currentQuestion.prompt}</h3>
      {currentQuestion.options.map((option, index) => (
        <button
          key={option}
          type="button"
          className="opt"
          onClick={() => handleAnswer(index)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
