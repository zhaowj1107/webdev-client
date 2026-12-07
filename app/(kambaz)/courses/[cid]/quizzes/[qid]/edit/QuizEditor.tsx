"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { FaCheckCircle } from "react-icons/fa";
import { MdDoNotDisturbAlt } from "react-icons/md";
import * as client from "../../../../../quizzes/client";
import { totalPoints, type Quiz } from "../../../../../quizzes/types";
import { useAccountContext } from "../../../../../account/AccountContext";
import { isFaculty } from "../../../../../account/roles";
import DetailsEditor from "./DetailsEditor";
import QuestionsEditor from "./QuestionsEditor";

export default function QuizEditor() {
  const { cid, qid } = useParams();
  const courseId = String(cid);
  const quizId = String(qid);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentUser } = useAccountContext();
  const [tab, setTab] = useState(searchParams.get("tab") === "questions" ? "questions" : "details");
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const base = `/courses/${courseId}/quizzes`;

  useEffect(() => {
    if (!isFaculty(currentUser)) {
      router.replace(`${base}/${quizId}`);
      return;
    }
    client.findQuiz(quizId).then(setQuiz).catch(() => setError("Quiz not found."));
  }, [quizId, currentUser, router, base]);

  if (error) return <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>;
  if (!quiz) return <p>Loading…</p>;

  const points = totalPoints(quiz.questions);
  const save = async (publish: boolean) => {
    setSaving(true);
    try {
      await client.updateQuiz({ ...quiz, points, ...(publish ? { published: true } : {}) });
      router.push(publish ? base : `${base}/${quizId}`);
    } catch {
      setError("Unable to save the quiz.");
      setSaving(false);
    }
  };
  const switchTab = (next: "details" | "questions") => {
    setTab(next);
    router.replace(`${base}/${quizId}/edit${next === "questions" ? "?tab=questions" : ""}`);
  };
  const tabClass = (name: string) =>
    `-mb-px border px-4 py-2 ${tab === name ? "border-neutral-300 border-b-white bg-white text-neutral-900" : "border-transparent text-red-600"}`;

  return (
    <div id="wd-quiz-editor" className="max-w-4xl">
      <div className="mb-2 flex items-center justify-end gap-4 text-lg">
        <span id="wd-quiz-points">Points {points}</span>
        <span className="flex items-center gap-1">
          {quiz.published ? (
            <>
              <FaCheckCircle className="text-green-600" /> Published
            </>
          ) : (
            <>
              <MdDoNotDisturbAlt className="text-neutral-500" /> Not Published
            </>
          )}
        </span>
      </div>
      <div className="flex border-b border-neutral-300">
        <button type="button" id="wd-quiz-details-tab" className={tabClass("details")} onClick={() => switchTab("details")}>
          Details
        </button>
        <button type="button" id="wd-quiz-questions-tab" className={tabClass("questions")} onClick={() => switchTab("questions")}>
          Questions
        </button>
      </div>
      <div className="py-4">
        {tab === "details" ? (
          <DetailsEditor quiz={quiz} points={points} onChange={setQuiz} />
        ) : (
          <QuestionsEditor
            questions={quiz.questions}
            onChange={(questions) => setQuiz({ ...quiz, questions })}
          />
        )}
      </div>
      <hr className="mb-3" />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          id="wd-quiz-cancel"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5"
          onClick={() => router.push(base)}
        >
          Cancel
        </button>
        <button
          type="button"
          id="wd-quiz-save-publish"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5"
          disabled={saving}
          onClick={() => save(true)}
        >
          Save &amp; Publish
        </button>
        <button
          type="button"
          id="wd-quiz-save"
          className="rounded bg-red-600 px-4 py-1.5 text-white"
          disabled={saving}
          onClick={() => save(false)}
        >
          Save
        </button>
      </div>
    </div>
  );
}
