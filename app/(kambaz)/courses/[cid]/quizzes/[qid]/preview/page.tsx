"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaExclamationCircle, FaPencilAlt } from "react-icons/fa";
import * as client from "../../../../../quizzes/client";
import QuizTaker from "../../../../../quizzes/QuizTaker";
import AttemptResults from "../../../../../quizzes/AttemptResults";
import RichText from "../../../../../quizzes/RichText";
import type { GradedResult, Quiz } from "../../../../../quizzes/types";
import { useAccountContext } from "../../../../../account/AccountContext";
import { isFaculty } from "../../../../../account/roles";

// Faculty preview: answers are graded by the server but never stored
export default function QuizPreview() {
  const { cid, qid } = useParams();
  const courseId = String(cid);
  const quizId = String(qid);
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [result, setResult] = useState<GradedResult | null>(null);
  const [startedAt, setStartedAt] = useState(0);
  const [run, setRun] = useState(0);
  const base = `/courses/${courseId}/quizzes/${quizId}`;

  useEffect(() => {
    if (!isFaculty(currentUser)) {
      router.replace(base);
      return;
    }
    client.findQuiz(quizId).then((q) => {
      setQuiz(q);
      setStartedAt(Date.now());
    });
  }, [quizId, currentUser, router, base]);

  if (!quiz) return <p>Loading…</p>;
  return (
    <div id="wd-quiz-preview-screen" className="max-w-5xl">
      <h1 className="mb-2 text-2xl font-semibold">{quiz.title}</h1>
      <p className="mb-3 flex items-center gap-2 rounded bg-red-50 px-3 py-2 text-red-700">
        <FaExclamationCircle /> This is a preview of the quiz. Your answers are not saved.
      </p>
      {!result ? (
        <>
          <RichText html={quiz.description} className="mb-3" />
          <QuizTaker
            key={run}
            quiz={quiz}
            startedAt={startedAt}
            onSubmit={async (answers) => setResult(await client.previewQuiz(quizId, answers))}
          />
        </>
      ) : (
        <>
          <AttemptResults
            quiz={result.quiz ?? quiz}
            answers={result.answers}
            score={result.score}
            totalPoints={result.totalPoints}
            showCorrectAnswers
          />
          <button
            type="button"
            id="wd-quiz-preview-again"
            className="rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5"
            onClick={() => {
              setResult(null);
              setStartedAt(Date.now());
              setRun(run + 1);
            }}
          >
            Preview Again
          </button>
        </>
      )}
      <div className="mt-4 border-t border-neutral-300 pt-3">
        <Link
          id="wd-quiz-preview-edit"
          href={`${base}/edit?tab=questions`}
          className="inline-flex items-center gap-2 rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5 text-neutral-900 no-underline"
        >
          <FaPencilAlt /> Keep Editing This Quiz
        </Link>
      </div>
    </div>
  );
}
