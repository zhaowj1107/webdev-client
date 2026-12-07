"use client";
import RichTextEditor from "../../../../../quizzes/RichTextEditor";
import {
  ASSIGNMENT_GROUPS,
  QUIZ_TYPES,
  SHOW_CORRECT_ANSWERS,
  fromLocalInput,
  toLocalInput,
  type Quiz,
} from "../../../../../quizzes/types";

const input = "w-full rounded border border-neutral-300 px-3 py-1.5";
const label = "pt-1.5 md:w-48 md:shrink-0 md:text-right";

function Field({ title, htmlFor, children }: { title: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 flex flex-col gap-1 md:flex-row md:gap-4">
      <label htmlFor={htmlFor} className={label}>
        {title}
      </label>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function Check({
  id,
  checked,
  onChange,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={id} className="mb-2 flex items-center gap-2">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {children}
    </label>
  );
}

export default function DetailsEditor({
  quiz,
  points,
  onChange,
}: {
  quiz: Quiz;
  points: number;
  onChange: (quiz: Quiz) => void;
}) {
  const set = <K extends keyof Quiz>(key: K, value: Quiz[K]) => onChange({ ...quiz, [key]: value });
  return (
    <div id="wd-quiz-details-editor">
      <input
        id="wd-quiz-title"
        className={`${input} mb-4 text-lg`}
        value={quiz.title}
        onChange={(e) => set("title", e.target.value)}
        placeholder="Quiz title"
      />
      <p className="mb-1">Quiz Instructions:</p>
      <div className="mb-6">
        <RichTextEditor
          id="wd-quiz-description"
          value={quiz.description}
          onChange={(html) => set("description", html)}
        />
      </div>

      <Field title="Quiz Type" htmlFor="wd-quiz-type">
        <select id="wd-quiz-type" className={input} value={quiz.quizType} onChange={(e) => set("quizType", e.target.value as Quiz["quizType"])}>
          {Object.entries(QUIZ_TYPES).map(([value, text]) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
      </Field>
      <Field title="Points" htmlFor="wd-quiz-total-points">
        <input id="wd-quiz-total-points" className={`${input} bg-neutral-100`} value={points} readOnly title="Sum of the question points" />
      </Field>
      <Field title="Assignment Group" htmlFor="wd-quiz-group">
        <select id="wd-quiz-group" className={input} value={quiz.assignmentGroup} onChange={(e) => set("assignmentGroup", e.target.value as Quiz["assignmentGroup"])}>
          {Object.entries(ASSIGNMENT_GROUPS).map(([value, text]) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
      </Field>

      <Field title="Options">
        <Check id="wd-quiz-shuffle" checked={quiz.shuffleAnswers} onChange={(v) => set("shuffleAnswers", v)}>
          Shuffle Answers
        </Check>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Check id="wd-quiz-has-time-limit" checked={quiz.timeLimit > 0} onChange={(v) => set("timeLimit", v ? 20 : 0)}>
            Time Limit
          </Check>
          {quiz.timeLimit > 0 && (
            <span className="mb-2 flex items-center gap-2">
              <input
                id="wd-quiz-time-limit"
                type="number"
                min={1}
                className="w-20 rounded border border-neutral-300 px-2 py-1"
                value={quiz.timeLimit}
                onChange={(e) => set("timeLimit", Math.max(1, Number(e.target.value) || 1))}
              />
              Minutes
            </span>
          )}
        </div>
        <div className="rounded border border-neutral-300 p-3">
          <Check id="wd-quiz-multiple-attempts" checked={quiz.multipleAttempts} onChange={(v) => set("multipleAttempts", v)}>
            Allow Multiple Attempts
          </Check>
          {quiz.multipleAttempts && (
            <label className="flex items-center gap-2 ps-6">
              How many attempts
              <input
                id="wd-quiz-attempts"
                type="number"
                min={1}
                className="w-20 rounded border border-neutral-300 px-2 py-1"
                value={quiz.howManyAttempts}
                onChange={(e) => set("howManyAttempts", Math.max(1, Number(e.target.value) || 1))}
              />
            </label>
          )}
        </div>
      </Field>

      <Field title="Show Correct Answers" htmlFor="wd-quiz-show-answers">
        <select id="wd-quiz-show-answers" className={input} value={quiz.showCorrectAnswers} onChange={(e) => set("showCorrectAnswers", e.target.value as Quiz["showCorrectAnswers"])}>
          {Object.entries(SHOW_CORRECT_ANSWERS).map(([value, text]) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
      </Field>
      <Field title="Access Code" htmlFor="wd-quiz-access-code">
        <input id="wd-quiz-access-code" className={input} value={quiz.accessCode} placeholder="Leave blank for none" onChange={(e) => set("accessCode", e.target.value)} />
      </Field>
      <Field title="Behavior">
        <Check id="wd-quiz-one-at-a-time" checked={quiz.oneQuestionAtATime} onChange={(v) => set("oneQuestionAtATime", v)}>
          One Question at a Time
        </Check>
        <Check id="wd-quiz-webcam" checked={quiz.webcamRequired} onChange={(v) => set("webcamRequired", v)}>
          Webcam Required
        </Check>
        <Check id="wd-quiz-lock" checked={quiz.lockQuestionsAfterAnswering} onChange={(v) => set("lockQuestionsAfterAnswering", v)}>
          Lock Questions After Answering
        </Check>
      </Field>

      <Field title="Assign">
        <div className="rounded border border-neutral-300 p-4">
          <p className="mb-1 font-semibold">Assign to</p>
          <p className="mb-3 inline-block rounded bg-neutral-100 px-2 py-1 text-sm">Everyone</p>
          <label htmlFor="wd-quiz-due" className="mb-1 block font-semibold">Due</label>
          <input id="wd-quiz-due" type="datetime-local" className={`${input} mb-3`} value={toLocalInput(quiz.dueDate)} onChange={(e) => set("dueDate", fromLocalInput(e.target.value))} />
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <label htmlFor="wd-quiz-available" className="mb-1 block font-semibold">Available from</label>
              <input id="wd-quiz-available" type="datetime-local" className={input} value={toLocalInput(quiz.availableDate)} onChange={(e) => set("availableDate", fromLocalInput(e.target.value))} />
            </div>
            <div className="flex-1">
              <label htmlFor="wd-quiz-until" className="mb-1 block font-semibold">Until</label>
              <input id="wd-quiz-until" type="datetime-local" className={input} value={toLocalInput(quiz.untilDate)} onChange={(e) => set("untilDate", fromLocalInput(e.target.value))} />
            </div>
          </div>
        </div>
      </Field>
    </div>
  );
}
