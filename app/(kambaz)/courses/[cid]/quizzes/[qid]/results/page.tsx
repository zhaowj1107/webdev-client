"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../../../quizzes/client";
import AttemptResults from "../../../../../quizzes/AttemptResults";
import { formatDate, type AttemptInfo } from "../../../../../quizzes/types";
import { useAccountContext } from "../../../../../account/AccountContext";

// The student's last attempt: answers, score, green / red per question
export default function QuizResults() {
  const { cid, qid } = useParams();
  const courseId = String(cid);
  const quizId = String(qid);
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const [info, setInfo] = useState<AttemptInfo | null>(null);
  const [error, setError] = useState("");
  const base = `/courses/${courseId}/quizzes/${quizId}`;

  useEffect(() => {
    if (!currentUser) {
      router.replace("/account/signin");
      return;
    }
    client.findMyAttempts(quizId).then(setInfo).catch(() => setError("Quiz not found."));
  }, [quizId, currentUser, router]);

  if (error) return <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>;
  if (!info) return <p>Loading…</p>;
  const last = info.lastAttempt;
  const left = info.maxAttempts - info.attemptsUsed;
  return (
    <div id="wd-quiz-results-screen" className="max-w-4xl">
      <h1 className="mb-1 text-2xl font-semibold">{info.quiz.title}</h1>
      {!last ? (
        <p>You have not taken this quiz yet. <Link href={base}>Back to the quiz</Link></p>
      ) : (
        <>
          <p className="mb-3 text-sm text-neutral-600">
            Attempt {last.attempt} of {info.maxAttempts}, submitted {formatDate(last.submittedAt)}
            {!info.showCorrectAnswers && " · Correct answers are hidden for this quiz."}
          </p>
          <AttemptResults
            quiz={info.quiz}
            answers={last.answers}
            score={last.score}
            totalPoints={last.totalPoints}
            showCorrectAnswers={info.showCorrectAnswers}
          />
          {info.history.length > 1 && (
            <div className="mb-4">
              <h4 className="mb-1 font-semibold">Attempt history</h4>
              <ul className="m-0 list-none p-0 text-sm">
                {info.history.map((h) => (
                  <li key={h.attempt}>
                    Attempt {h.attempt}: {h.score} / {h.totalPoints} ({formatDate(h.submittedAt)})
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex gap-2">
            <Link
              href={`/courses/${courseId}/quizzes`}
              className="rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5 text-neutral-900 no-underline"
            >
              Back to Quizzes
            </Link>
            {left > 0 && info.availability === "AVAILABLE" && (
              <Link
                id="wd-quiz-retake"
                href={`${base}/take`}
                className="rounded bg-red-600 px-4 py-1.5 text-white no-underline"
              >
                Take Again ({left} left)
              </Link>
            )}
          </div>
        </>
      )}
    </div>
  );
}
