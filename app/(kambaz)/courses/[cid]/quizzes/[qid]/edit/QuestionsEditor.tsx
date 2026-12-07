"use client";
import { useState } from "react";
import { FaPencilAlt, FaPlus, FaTrash } from "react-icons/fa";
import RichText from "../../../../../quizzes/RichText";
import {
  QUESTION_TYPES,
  newQuestion,
  totalPoints,
  type Question,
} from "../../../../../quizzes/types";
import QuestionEditor from "./QuestionEditor";

function AnswerSummary({ question }: { question: Question }) {
  if (question.type === "MULTIPLE_CHOICE") {
    return (
      <ul className="m-0 list-none p-0 text-sm">
        {question.choices.map((c) => (
          <li key={c._id} className={c.correct ? "font-semibold text-green-700" : ""}>
            {c.correct ? "✓ " : "○ "}
            {c.text || "(empty choice)"}
          </li>
        ))}
      </ul>
    );
  }
  if (question.type === "TRUE_FALSE") {
    return <p className="m-0 text-sm text-green-700">✓ {question.correctAnswer ? "True" : "False"}</p>;
  }
  return (
    <p className="m-0 text-sm text-green-700">
      Accepted: {(question.blanks ?? []).filter(Boolean).join(" / ") || "(none)"}
    </p>
  );
}

// Questions tab: edits stay in the quiz draft until the quiz is saved
export default function QuestionsEditor({
  questions,
  onChange,
}: {
  questions: Question[];
  onChange: (questions: Question[]) => void;
}) {
  const [editing, setEditing] = useState<string | null>(null);
  const add = () => {
    const question = newQuestion();
    onChange([...questions, question]);
    setEditing(question._id);
  };
  return (
    <div id="wd-quiz-questions-editor">
      <p className="mb-3 text-right text-sm text-neutral-600">
        {questions.length} questions · {totalPoints(questions)} points
      </p>
      {questions.length === 0 && (
        <p id="wd-quiz-no-questions" className="mb-3 rounded bg-neutral-100 px-3 py-4 text-center text-neutral-600">
          No questions yet. Click + New Question to add one.
        </p>
      )}
      <ol className="m-0 list-none p-0">
        {questions.map((q, index) =>
          editing === q._id ? (
            <li key={q._id} className="mb-4">
              <QuestionEditor
                question={q}
                onCancel={() => {
                  // A brand-new question that was never saved is discarded
                  if (q._id.startsWith("new-") && !q.question && q.title === "New Question") {
                    onChange(questions.filter((x) => x._id !== q._id));
                  }
                  setEditing(null);
                }}
                onSave={(saved) => {
                  onChange(questions.map((x) => (x._id === q._id ? saved : x)));
                  setEditing(null);
                }}
              />
            </li>
          ) : (
            <li key={q._id} className="wd-quiz-question-preview mb-4 rounded border border-neutral-300">
              <div className="flex items-center justify-between bg-neutral-100 px-3 py-2">
                <b>
                  Question {index + 1}: {q.title}
                </b>
                <span className="flex items-center gap-3 text-sm">
                  <span className="text-neutral-600">{QUESTION_TYPES[q.type]}</span>
                  <span>{q.points} pts</span>
                  <FaPencilAlt
                    className="wd-quiz-question-edit cursor-pointer text-blue-600"
                    title="Edit question"
                    onClick={() => setEditing(q._id)}
                  />
                  <FaTrash
                    className="wd-quiz-question-delete cursor-pointer text-red-600"
                    title="Delete question"
                    onClick={() => onChange(questions.filter((x) => x._id !== q._id))}
                  />
                </span>
              </div>
              <div className="px-3 py-2">
                <RichText html={q.question} className="mb-2" />
                <AnswerSummary question={q} />
              </div>
            </li>
          ),
        )}
      </ol>
      <div className="flex justify-center">
        <button
          type="button"
          id="wd-quiz-new-question"
          className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5"
          onClick={add}
          disabled={editing !== null}
        >
          <FaPlus /> New Question
        </button>
      </div>
    </div>
  );
}
