"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import * as client from "../../../../../quizzes/client";
import QuizTaker from "../../../../../quizzes/QuizTaker";
import RichText from "../../../../../quizzes/RichText";
import type { AttemptInfo, Quiz } from "../../../../../quizzes/types";
import { useAccountContext } from "../../../../../account/AccountContext";
import { isFaculty } from "../../../../../account/roles";

// Student attempt: the server grades and stores it
export default function TakeQuiz() {
  const { cid, qid } = useParams();
  const courseId = String(cid);
  const quizId = String(qid);
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const [info, setInfo] = useState<AttemptInfo | null>(null);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [accessCode, setAccessCode] = useState("");
  const [codeAccepted, setCodeAccepted] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [error, setError] = useState("");
  const base = `/courses/${courseId}/quizzes/${quizId}`;

  useEffect(() => {
    if (!currentUser) {
      router.replace("/account/signin");
      return;
    }
    if (isFaculty(currentUser)) {
      router.replace(`${base}/preview`);
      return;
    }
    Promise.all([client.findMyAttempts(quizId), client.findQuiz(quizId)])
      .then(([attempts, q]) => {
        setInfo(attempts);
        setQuiz(q);
        if (!q.accessCode) {
          setCodeAccepted(true);
          setStartedAt(Date.now());
        }
      })
      .catch(() => setError("Quiz not found."));
  }, [quizId, currentUser, router, base]);

  if (error) return <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>;
  if (!quiz || !info) return <p>Loading…</p>;

  const blocked =
    info.availability !== "AVAILABLE"
      ? info.availability === "CLOSED"
        ? "This quiz is closed."
        : "This quiz is not available yet."
      : info.attemptsUsed >= info.maxAttempts
        ? "You have used all of your attempts for this quiz."
        : "";
  if (blocked) {
    return (
      <div>
        <p className="mb-3 rounded bg-yellow-100 px-3 py-2 text-yellow-900">{blocked}</p>
        <Link href={base}>Back to the quiz</Link>
      </div>
    );
  }

  return (
    <div id="wd-take-quiz" className="max-w-5xl">
      <h1 className="mb-1 text-2xl font-semibold">{quiz.title}</h1>
      <p className="mb-3 text-sm text-neutral-600">
        Attempt {info.attemptsUsed + 1} of {info.maxAttempts} · Started{" "}
        {startedAt ? new Date(startedAt).toLocaleTimeString() : "—"}
      </p>
      <RichText html={quiz.description} className="mb-3" />
      {!codeAccepted ? (
        <div id="wd-quiz-access" className="max-w-sm rounded border border-neutral-300 p-4">
          <label htmlFor="wd-quiz-access-code-input" className="mb-2 block font-semibold">
            This quiz requires an access code
          </label>
          <input
            id="wd-quiz-access-code-input"
            className="mb-2 w-full rounded border border-neutral-300 px-3 py-1.5"
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
          />
          <button
            type="button"
            id="wd-quiz-access-submit"
            className="rounded bg-red-600 px-4 py-1.5 text-white"
            onClick={() => {
              if (!accessCode.trim()) return;
              setCodeAccepted(true);
              setStartedAt(Date.now());
            }}
          >
            Begin
          </button>
        </div>
      ) : (
        <QuizTaker
          quiz={quiz}
          startedAt={startedAt}
          onSubmit={async (answers) => {
            try {
              await client.submitAttempt(quizId, answers, accessCode, new Date(startedAt).toISOString());
              router.push(`${base}/results`);
            } catch (e) {
              const message = axios.isAxiosError(e) ? e.response?.data?.message : "";
              setError(message || "Unable to submit the quiz.");
              throw e;
            }
          }}
        />
      )}
    </div>
  );
}
