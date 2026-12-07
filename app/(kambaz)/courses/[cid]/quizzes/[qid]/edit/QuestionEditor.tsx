"use client";
import { useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";
import RichTextEditor from "../../../../../quizzes/RichTextEditor";
import {
  QUESTION_TYPES,
  tempId,
  type Question,
  type QuestionType,
} from "../../../../../quizzes/types";

const HINTS: Record<QuestionType, string> = {
  MULTIPLE_CHOICE:
    "Enter your question and multiple answers, then select the one correct answer.",
  TRUE_FALSE: "Enter your question text, then select if True or False is the correct answer.",
  FILL_IN_BLANK:
    "Enter your question text, then define all possible correct answers for the blank. Students will see the question followed by a small text box to type their answer.",
};

// Edits one question; Cancel throws the draft away, Update keeps it
export default function QuestionEditor({
  question,
  onCancel,
  onSave,
}: {
  question: Question;
  onCancel: () => void;
  onSave: (question: Question) => void;
}) {
  const [draft, setDraft] = useState<Question>(question);
  const [error, setError] = useState("");

  const changeType = (type: QuestionType) => {
    setDraft({
      ...draft,
      type,
      choices:
        type === "MULTIPLE_CHOICE" && draft.choices.length === 0
          ? [
              { _id: tempId(), text: "", correct: true },
              { _id: tempId(), text: "", correct: false },
            ]
          : draft.choices,
      blanks: type === "FILL_IN_BLANK" && !(draft.blanks ?? []).length ? [""] : draft.blanks,
    });
  };

  const validate = () => {
    if (draft.type === "MULTIPLE_CHOICE") {
      if (draft.choices.length < 2) return "Add at least two choices.";
      if (!draft.choices.some((c) => c.correct)) return "Select the correct choice.";
    }
    if (draft.type === "FILL_IN_BLANK" && !(draft.blanks ?? []).some((b) => b.trim())) {
      return "Add at least one possible answer.";
    }
    return "";
  };

  const blanks = draft.blanks ?? [];
  return (
    <div id="wd-question-editor" className="rounded border border-neutral-400 shadow-sm">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-300 bg-neutral-50 px-3 py-2">
        <input
          id="wd-question-title"
          className="min-w-0 flex-1 rounded border border-neutral-300 px-2 py-1"
          value={draft.title}
          placeholder="Question title"
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        />
        <select
          id="wd-question-type"
          className="rounded border border-neutral-300 px-2 py-1"
          value={draft.type}
          onChange={(e) => changeType(e.target.value as QuestionType)}
        >
          {Object.entries(QUESTION_TYPES).map(([value, text]) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
        <label className="flex items-center gap-1">
          pts:
          <input
            id="wd-question-points"
            type="number"
            min={0}
            className="w-20 rounded border border-neutral-300 px-2 py-1"
            value={draft.points}
            onChange={(e) => setDraft({ ...draft, points: Math.max(0, Number(e.target.value) || 0) })}
          />
        </label>
      </div>
      <div className="px-3 py-3">
        <p className="mb-2 text-sm text-neutral-600">{HINTS[draft.type]}</p>
        <p className="mb-1 font-semibold">Question:</p>
        <div className="mb-4">
          <RichTextEditor
            id="wd-question-text"
            value={draft.question}
            onChange={(html) => setDraft({ ...draft, question: html })}
          />
        </div>
        <p className="mb-2 font-semibold">Answers:</p>

        {draft.type === "MULTIPLE_CHOICE" && (
          <div id="wd-question-choices">
            {draft.choices.map((choice, i) => (
              <div key={choice._id} className="mb-2 flex items-start gap-2">
                <label className={`flex w-36 shrink-0 items-center gap-1 pt-2 text-sm ${choice.correct ? "font-semibold text-green-700" : "text-neutral-600"}`}>
                  <input
                    type="radio"
                    name={`correct-${draft._id}`}
                    checked={!!choice.correct}
                    onChange={() =>
                      setDraft({
                        ...draft,
                        choices: draft.choices.map((c) => ({ ...c, correct: c._id === choice._id })),
                      })
                    }
                  />
                  {choice.correct ? "Correct Answer" : "Possible Answer"}
                </label>
                <textarea
                  className="wd-question-choice min-w-0 flex-1 rounded border border-neutral-300 px-2 py-1"
                  rows={2}
                  value={choice.text}
                  placeholder={`Choice ${i + 1}`}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      choices: draft.choices.map((c) => (c._id === choice._id ? { ...c, text: e.target.value } : c)),
                    })
                  }
                />
                <FaTrash
                  className="mt-2 cursor-pointer text-neutral-500 hover:text-red-600"
                  title="Remove choice"
                  onClick={() => setDraft({ ...draft, choices: draft.choices.filter((c) => c._id !== choice._id) })}
                />
              </div>
            ))}
            <button
              type="button"
              id="wd-question-add-choice"
              className="inline-flex items-center gap-1 text-sm text-red-600"
              onClick={() =>
                setDraft({
                  ...draft,
                  choices: [...draft.choices, { _id: tempId(), text: "", correct: draft.choices.length === 0 }],
                })
              }
            >
              <FaPlus /> Add Another Answer
            </button>
          </div>
        )}

        {draft.type === "TRUE_FALSE" && (
          <div id="wd-question-true-false" className="flex flex-col gap-2">
            {[true, false].map((value) => (
              <label key={String(value)} className={`flex items-center gap-2 ${draft.correctAnswer === value ? "font-semibold text-green-700" : ""}`}>
                <input
                  type="radio"
                  name={`tf-${draft._id}`}
                  checked={draft.correctAnswer === value}
                  onChange={() => setDraft({ ...draft, correctAnswer: value })}
                />
                {value ? "True" : "False"}
              </label>
            ))}
          </div>
        )}

        {draft.type === "FILL_IN_BLANK" && (
          <div id="wd-question-blanks">
            {blanks.map((blank, i) => (
              <div key={i} className="mb-2 flex items-center gap-2">
                <span className="w-36 shrink-0 text-sm text-neutral-600">Possible Answer</span>
                <input
                  className="wd-question-blank min-w-0 flex-1 rounded border border-neutral-300 px-2 py-1"
                  value={blank}
                  onChange={(e) => setDraft({ ...draft, blanks: blanks.map((b, j) => (j === i ? e.target.value : b)) })}
                />
                <FaTrash
                  className="cursor-pointer text-neutral-500 hover:text-red-600"
                  title="Remove answer"
                  onClick={() => setDraft({ ...draft, blanks: blanks.filter((_b, j) => j !== i) })}
                />
              </div>
            ))}
            <button
              type="button"
              id="wd-question-add-blank"
              className="inline-flex items-center gap-1 text-sm text-red-600"
              onClick={() => setDraft({ ...draft, blanks: [...blanks, ""] })}
            >
              <FaPlus /> Add Another Answer
            </button>
            <p className="mt-1 text-xs text-neutral-500">Answers are compared case-insensitively.</p>
          </div>
        )}

        {error && <p className="mt-3 rounded bg-red-100 px-3 py-2 text-sm text-red-800">{error}</p>}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            id="wd-question-cancel"
            className="rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            id="wd-question-save"
            className="rounded bg-red-600 px-4 py-1.5 text-white"
            onClick={() => {
              const problem = validate();
              if (problem) {
                setError(problem);
                return;
              }
              onSave({
                ...draft,
                blanks: draft.type === "FILL_IN_BLANK" ? blanks.filter((b) => b.trim()) : draft.blanks,
              });
            }}
          >
            Update Question
          </button>
        </div>
      </div>
    </div>
  );
}
