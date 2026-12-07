"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import * as client from "../../../../quizzes/client";
import RichText from "../../../../quizzes/RichText";
import {
  ASSIGNMENT_GROUPS,
  QUIZ_TYPES,
  SHOW_CORRECT_ANSWERS,
  availabilityOf,
  formatDate,
  maxAttempts,
  yesNo,
  type AttemptInfo,
  type Quiz,
} from "../../../../quizzes/types";
import { useAccountContext } from "../../../../account/AccountContext";
import { isFaculty } from "../../../../account/roles";

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex gap-4 py-1">
      <dt className="w-56 shrink-0 text-right font-semibold">{label}</dt>
      <dd className="m-0">{value}</dd>
    </div>
  );
}

export default function QuizDetails() {
  const { cid, qid } = useParams();
  const courseId = String(cid);
  const quizId = String(qid);
  const { currentUser } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [info, setInfo] = useState<AttemptInfo | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    client
      .findQuiz(quizId)
      .then(setQuiz)
      .catch(() => setError("Quiz not found."));
    if (currentUser && !isFaculty(currentUser)) {
      client.findMyAttempts(quizId).then(setInfo).catch(() => {});
    }
  }, [quizId, currentUser]);

  if (error) return <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>;
  if (!quiz) return <p>Loading…</p>;
  const base = `/courses/${courseId}/quizzes/${quizId}`;

  if (faculty) {
    return (
      <div id="wd-quiz-details">
        <div className="mb-3 flex justify-center gap-2">
          <Link
            id="wd-quiz-preview"
            href={`${base}/preview`}
            className="rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5 text-neutral-900 no-underline"
          >
            Preview
          </Link>
          <Link
            id="wd-quiz-edit"
            href={`${base}/edit`}
            className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-4 py-1.5 text-neutral-900 no-underline"
          >
            <FaPencilAlt /> Edit
          </Link>
        </div>
        <hr className="mb-3" />
        <h1 className="mb-1 text-2xl font-semibold">{quiz.title}</h1>
        <p className="mb-3 text-sm">
          {quiz.published ? (
            <span className="text-green-700">Published</span>
          ) : (
            <span className="text-neutral-500">Not published</span>
          )}
        </p>
        <dl className="mb-4">
          <Row label="Quiz Type" value={QUIZ_TYPES[quiz.quizType]} />
          <Row label="Points" value={quiz.points} />
          <Row label="Assignment Group" value={ASSIGNMENT_GROUPS[quiz.assignmentGroup]} />
          <Row label="Shuffle Answers" value={yesNo(quiz.shuffleAnswers)} />
          <Row label="Time Limit" value={quiz.timeLimit > 0 ? `${quiz.timeLimit} Minutes` : "No time limit"} />
          <Row label="Multiple Attempts" value={yesNo(quiz.multipleAttempts)} />
          {quiz.multipleAttempts && <Row label="How Many Attempts" value={quiz.howManyAttempts} />}
          <Row label="Show Correct Answers" value={SHOW_CORRECT_ANSWERS[quiz.showCorrectAnswers]} />
          <Row label="Access Code" value={quiz.accessCode || "None"} />
          <Row label="One Question at a Time" value={yesNo(quiz.oneQuestionAtATime)} />
          <Row label="Webcam Required" value={yesNo(quiz.webcamRequired)} />
          <Row label="Lock Questions After Answering" value={yesNo(quiz.lockQuestionsAfterAnswering)} />
        </dl>
        <table className="w-full max-w-2xl border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-300">
              <th className="p-2">Due</th>
              <th className="p-2">For</th>
              <th className="p-2">Available from</th>
              <th className="p-2">Until</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2">{formatDate(quiz.dueDate)}</td>
              <td className="p-2">Everyone</td>
              <td className="p-2">{formatDate(quiz.availableDate)}</td>
              <td className="p-2">{formatDate(quiz.untilDate)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  // Student view
  const availability = availabilityOf(quiz);
  const allowed = maxAttempts(quiz);
  const used = info?.attemptsUsed ?? 0;
  const left = allowed - used;
  const reason = !currentUser
    ? "Sign in to take this quiz."
    : availability.state === "CLOSED"
      ? "This quiz is closed."
      : availability.state === "NOT_YET"
        ? availability.label + "."
        : left <= 0
          ? "You have used all of your attempts."
          : "";
  return (
    <div id="wd-quiz-details">
      <h1 className="mb-2 text-2xl font-semibold">{quiz.title}</h1>
      <div className="mb-3 flex flex-wrap gap-x-6 gap-y-1 border-y border-neutral-300 py-2 text-sm">
        <span><b>Due</b> {formatDate(quiz.dueDate)}</span>
        <span><b>Points</b> {quiz.points}</span>
        <span><b>Questions</b> {quiz.questions.length}</span>
        <span><b>Available</b> {formatDate(quiz.availableDate)} – {formatDate(quiz.untilDate)}</span>
        <span><b>Time Limit</b> {quiz.timeLimit > 0 ? `${quiz.timeLimit} Minutes` : "None"}</span>
        <span><b>Allowed Attempts</b> {allowed}</span>
      </div>
      <RichText html={quiz.description} className="mb-4" />
      {info?.lastAttempt && (
        <p id="wd-quiz-last-score" className="mb-3">
          Last attempt ({used} of {allowed} used): <b>{info.lastAttempt.score} / {info.lastAttempt.totalPoints}</b>{" "}
          — <Link href={`${base}/results`} id="wd-quiz-view-results">View results</Link>
        </p>
      )}
      <div className="flex flex-col items-center gap-2">
        <Link
          id="wd-quiz-start"
          href={reason ? "#" : `${base}/take`}
          aria-disabled={!!reason}
          className={`rounded px-6 py-2 text-white no-underline ${reason ? "pointer-events-none bg-neutral-400" : "bg-red-600"}`}
        >
          {used > 0 ? "Take the Quiz Again" : "Start the Quiz"}
        </Link>
        {reason && <p className="text-sm text-neutral-600">{reason}</p>}
      </div>
    </div>
  );
}
