"use client";
import { useEffect, useRef, useState } from "react";
import { FaExclamationTriangle } from "react-icons/fa";
import RichText from "./RichText";
import type { AnswerMap, AnswerValue, Question, Quiz } from "./types";

function shuffled<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function QuestionInput({
  question,
  value,
  disabled,
  order,
  onChange,
}: {
  question: Question;
  value: AnswerValue;
  disabled: boolean;
  order: string[];
  onChange: (value: AnswerValue) => void;
}) {
  if (question.type === "MULTIPLE_CHOICE") {
    const choices = order
      .map((id) => question.choices.find((c) => c._id === id))
      .filter((c): c is NonNullable<typeof c> => !!c);
    return (
      <div className="flex flex-col gap-2">
        {choices.map((choice) => (
          <label key={choice._id} className="flex items-start gap-2 border-t border-neutral-200 pt-2">
            <input
              type="radio"
              name={`q-${question._id}`}
              checked={value === choice._id}
              disabled={disabled}
              onChange={() => onChange(choice._id)}
              className="mt-1"
            />
            <span className="whitespace-pre-wrap">{choice.text}</span>
          </label>
        ))}
      </div>
    );
  }
  if (question.type === "TRUE_FALSE") {
    return (
      <div className="flex flex-col gap-2">
        {[true, false].map((option) => (
          <label key={String(option)} className="flex items-center gap-2 border-t border-neutral-200 pt-2">
            <input
              type="radio"
              name={`q-${question._id}`}
              checked={value === option}
              disabled={disabled}
              onChange={() => onChange(option)}
            />
            {option ? "True" : "False"}
          </label>
        ))}
      </div>
    );
  }
  return (
    <input
      className="wd-fill-in-blank w-full max-w-md rounded border border-neutral-300 px-3 py-1.5"
      placeholder="Your answer"
      value={typeof value === "string" ? value : ""}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

// Used by both the faculty preview and the student attempt
export default function QuizTaker({
  quiz,
  startedAt,
  onSubmit,
}: {
  quiz: Quiz;
  startedAt: number;
  onSubmit: (answers: AnswerMap) => Promise<void>;
}) {
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [index, setIndex] = useState(0);
  const [locked, setLocked] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [now, setNow] = useState(startedAt);
  // Choice order is fixed once per attempt
  const [orders] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(
      quiz.questions.map((q) => {
        const ids = q.choices.map((c) => c._id);
        return [q._id, quiz.shuffleAnswers ? shuffled(ids) : ids];
      }),
    ),
  );
  const submittedRef = useRef(false);

  const submit = async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    try {
      await onSubmit(answers);
    } catch {
      submittedRef.current = false;
      setSubmitting(false);
    }
  };

  const deadline = quiz.timeLimit > 0 ? startedAt + quiz.timeLimit * 60 * 1000 : null;
  const remaining = deadline ? Math.max(0, deadline - now) : null;
  // Keep the latest submit for the timer callback
  const submitLatest = useRef(submit);
  useEffect(() => {
    submitLatest.current = submit;
  });
  useEffect(() => {
    if (!deadline) return;
    const timer = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= deadline) {
        // Time is up: submit what has been answered so far
        clearInterval(timer);
        submitLatest.current();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  const questions = quiz.questions;
  const oneAtATime = quiz.oneQuestionAtATime;
  const visible = oneAtATime ? questions.slice(index, index + 1) : questions;
  const answeredCount = questions.filter(
    (q) => answers[q._id] !== undefined && answers[q._id] !== "",
  ).length;
  const lockCurrent = () => {
    const current = questions[index];
    if (quiz.lockQuestionsAfterAnswering && current && !locked.includes(current._id)) {
      setLocked([...locked, current._id]);
    }
  };
  const minutes = remaining !== null ? Math.floor(remaining / 60000) : 0;
  const seconds = remaining !== null ? Math.floor((remaining % 60000) / 1000) : 0;

  return (
    <div id="wd-quiz-taker" className="flex flex-col gap-4 lg:flex-row">
      <div className="min-w-0 flex-1">
        {quiz.webcamRequired && (
          <p className="mb-3 flex items-center gap-2 rounded bg-yellow-100 px-3 py-2 text-yellow-900">
            <FaExclamationTriangle /> This quiz requires a webcam.
          </p>
        )}
        {questions.length === 0 && (
          <p className="rounded bg-neutral-100 px-3 py-2">This quiz has no questions yet.</p>
        )}
        {visible.map((q) => {
          const number = questions.indexOf(q) + 1;
          return (
            <div key={q._id} className="wd-quiz-question mb-4 rounded border border-neutral-300">
              <div className="flex items-center justify-between bg-neutral-100 px-3 py-2">
                <b>
                  Question {number}
                  {q.title ? `: ${q.title}` : ""}
                </b>
                <span className="text-sm">{q.points} pts</span>
              </div>
              <div className="px-3 py-3">
                <RichText html={q.question} className="mb-3" />
                <QuestionInput
                  question={q}
                  value={answers[q._id] ?? null}
                  disabled={locked.includes(q._id) || submitting}
                  order={orders[q._id] ?? []}
                  onChange={(value) => setAnswers({ ...answers, [q._id]: value })}
                />
              </div>
            </div>
          );
        })}
        {oneAtATime && questions.length > 0 && (
          <div className="mb-4 flex justify-between">
            <button
              type="button"
              id="wd-quiz-prev"
              className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 disabled:opacity-40"
              disabled={index === 0 || quiz.lockQuestionsAfterAnswering}
              onClick={() => setIndex(index - 1)}
            >
              ◀ Previous
            </button>
            <button
              type="button"
              id="wd-quiz-next"
              className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 disabled:opacity-40"
              disabled={index >= questions.length - 1}
              onClick={() => {
                lockCurrent();
                setIndex(index + 1);
              }}
            >
              Next ▶
            </button>
          </div>
        )}
        <div className="flex items-center justify-end gap-3 rounded border border-neutral-300 px-3 py-2">
          <span className="text-sm text-neutral-600">
            {answeredCount} of {questions.length} answered
          </span>
          <button
            type="button"
            id="wd-quiz-submit"
            className="rounded bg-red-600 px-4 py-1.5 text-white disabled:opacity-50"
            disabled={submitting}
            onClick={submit}
          >
            {submitting ? "Submitting…" : "Submit Quiz"}
          </button>
        </div>
      </div>
      <aside className="w-full shrink-0 lg:w-56">
        {remaining !== null && (
          <p
            id="wd-quiz-timer"
            className={`mb-3 rounded px-3 py-2 font-mono ${remaining < 60000 ? "bg-red-100 text-red-800" : "bg-neutral-100"}`}
          >
            Time left: {minutes}:{String(seconds).padStart(2, "0")}
          </p>
        )}
        <h4 className="mb-1 font-semibold">Questions</h4>
        <ul className="m-0 list-none p-0 text-sm">
          {questions.map((q, i) => {
            const answered = answers[q._id] !== undefined && answers[q._id] !== "";
            return (
              <li key={q._id}>
                <button
                  type="button"
                  className={`py-0.5 text-left ${i === index && oneAtATime ? "font-bold" : ""} ${answered ? "text-neutral-900" : "text-red-600"}`}
                  disabled={!oneAtATime || quiz.lockQuestionsAfterAnswering}
                  onClick={() => setIndex(i)}
                >
                  {answered ? "✓" : "?"} Question {i + 1}
                </button>
              </li>
            );
          })}
        </ul>
      </aside>
    </div>
  );
}
