"use client";

import { useState } from "react";

const questions = [
  {
    prompt: "A buyer and seller are about to begin a project. What should they do first?",
    choices: ["Start right away and work out the details later", "Write down the scope, amount, timeline, and completion expectations", "Only discuss the amount"],
    answer: 1,
    feedback: "A shared written plan helps both sides understand the same expectations before work begins."
  },
  {
    prompt: "The seller says the work is finished. What is a helpful next step?",
    choices: ["Review the delivery against the agreed terms", "Assume everything is complete without checking", "Change the agreement without discussing it"],
    answer: 0,
    feedback: "Reviewing against the original terms keeps the conversation grounded in what both sides agreed."
  },
  {
    prompt: "The buyer spots something that may not match the agreement. What should happen?",
    choices: ["Document the concern and discuss a resolution", "Delete the agreement", "Make a decision without telling the other party"],
    answer: 0,
    feedback: "Clear notes and respectful discussion can help both parties understand the issue and agree on a next step."
  }
];

export default function EscrowGame() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const question = questions[questionIndex];

  function choose(index: number) {
    if (selected !== null) return;
    setSelected(index);
    if (index === question.answer) setScore((current) => current + 1);
  }

  function next() {
    if (questionIndex === questions.length - 1) setFinished(true);
    else {
      setQuestionIndex((current) => current + 1);
      setSelected(null);
    }
  }

  function restart() {
    setQuestionIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  }

  if (finished) return <section className="game-card game-result" aria-live="polite"><span className="eyebrow">Game complete</span><div className="game-score">{score}/{questions.length}</div><h2>{score === questions.length ? "Excellent teamwork!" : "Good start—keep the plan clear."}</h2><p>You practiced setting expectations, reviewing delivery, and discussing concerns. This is general education, not a guarantee of payment or a substitute for an actual escrow provider.</p><button className="button" onClick={restart}>Play again</button></section>;

  return <section className="game-card" aria-labelledby="game-question"><div className="game-progress"><span>Question {questionIndex + 1} of {questions.length}</span><span>{score} correct</span></div><div className="progress-track" aria-hidden="true"><span style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} /></div><h2 id="game-question">{question.prompt}</h2><div className="game-choices">{question.choices.map((choice, index) => <button key={choice} className={`game-choice${selected === index ? (index === question.answer ? " is-correct" : " is-wrong") : ""}`} onClick={() => choose(index)} disabled={selected !== null}>{choice}</button>)}</div>{selected !== null && <div className="game-feedback" aria-live="polite"><strong>{selected === question.answer ? "That’s right!" : "Here’s the best practice:"}</strong><p>{question.feedback}</p><button className="button" onClick={next}>{questionIndex === questions.length - 1 ? "See my result" : "Next question →"}</button></div>}<p className="game-disclaimer">Learning activity only. This website prototype does not hold or move funds.</p></section>;
}
