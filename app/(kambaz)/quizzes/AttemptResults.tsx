import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import RichText from "./RichText";
import type { GradedAnswer, Quiz } from "./types";

function describeAnswer(quiz: Quiz, questionId: string, answer: unknown) {
  const question = quiz.questions.find((q) => q._id === questionId);
  if (answer === null || answer === undefined || answer === "") return "(no answer)";
  if (question?.type === "MULTIPLE_CHOICE") {
    return question.choices.find((c) => c._id === answer)?.text || "(no answer)";
  }
  if (question?.type === "TRUE_FALSE") {
    return answer === true || answer === "true" ? "True" : "False";
  }
  return String(answer);
}

function correctAnswer(quiz: Quiz, questionId: string) {
  const q = quiz.questions.find((x) => x._id === questionId);
  if (!q) return "";
  if (q.type === "MULTIPLE_CHOICE") return q.choices.find((c) => c.correct)?.text ?? "";
  if (q.type === "TRUE_FALSE") return q.correctAnswer ? "True" : "False";
  return (q.blanks ?? []).filter(Boolean).join(" / ");
}

// Shows each question green (correct) or red (incorrect) with the score
export default function AttemptResults({
  quiz,
  answers,
  score,
  totalPoints,
  showCorrectAnswers,
}: {
  quiz: Quiz;
  answers: GradedAnswer[];
  score: number;
  totalPoints: number;
  showCorrectAnswers: boolean;
}) {
  const byQuestion = new Map(answers.map((a) => [a.question, a]));
  return (
    <div id="wd-quiz-results">
      <h3 id="wd-quiz-score" className="mb-3 text-xl font-semibold">
        Score: {score} out of {totalPoints}
      </h3>
      <ol className="m-0 list-none p-0">
        {quiz.questions.map((q, index) => {
          const graded = byQuestion.get(q._id);
          const correct = !!graded?.correct;
          return (
            <li
              key={q._id}
              className={`wd-quiz-result mb-4 rounded border-2 ${correct ? "border-green-600" : "border-red-600"}`}
            >
              <div
                className={`flex items-center justify-between px-3 py-2 ${correct ? "bg-green-50" : "bg-red-50"}`}
              >
                <span className="flex items-center gap-2 font-semibold">
                  {correct ? (
                    <FaCheckCircle className="text-green-600" title="Correct" />
                  ) : (
                    <FaTimesCircle className="text-red-600" title="Incorrect" />
                  )}
                  Question {index + 1}: {q.title}
                </span>
                <span className="text-sm">
                  {graded?.points ?? 0} / {q.points} pts
                </span>
              </div>
              <div className="px-3 py-2">
                <RichText html={q.question} className="mb-2" />
                <p className="m-0">
                  <b>Your answer:</b>{" "}
                  <span className={correct ? "text-green-700" : "text-red-700"}>
                    {describeAnswer(quiz, q._id, graded?.answer)}
                  </span>
                </p>
                {showCorrectAnswers && !correct && (
                  <p className="m-0 mt-1 text-green-700">
                    <b>Correct answer:</b> {correctAnswer(quiz, q._id)}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
