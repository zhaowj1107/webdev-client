export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_IN_BLANK";

export type Choice = { _id: string; text: string; correct?: boolean };

export type Question = {
  _id: string;
  type: QuestionType;
  title: string;
  points: number;
  question: string; // HTML
  choices: Choice[];
  correctAnswer?: boolean;
  blanks?: string[];
};

export type Quiz = {
  _id: string;
  course: string;
  title: string;
  description: string;
  quizType: "GRADED_QUIZ" | "PRACTICE_QUIZ" | "GRADED_SURVEY" | "UNGRADED_SURVEY";
  points: number;
  assignmentGroup: "QUIZZES" | "EXAMS" | "ASSIGNMENTS" | "PROJECT";
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: "IMMEDIATELY" | "AFTER_LAST_ATTEMPT" | "AFTER_DUE_DATE" | "NEVER";
  accessCode: string;
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  dueDate?: string | null;
  availableDate?: string | null;
  untilDate?: string | null;
  published: boolean;
  questions: Question[];
  questionCount?: number;
  attemptsUsed?: number;
  lastScore?: number | null;
  lastTotal?: number | null;
};

export type AnswerValue = string | boolean | null;
export type AnswerMap = Record<string, AnswerValue>;

export type GradedAnswer = {
  question: string;
  answer: AnswerValue;
  correct: boolean;
  points: number;
};

export type GradedResult = {
  answers: GradedAnswer[];
  score: number;
  totalPoints: number;
  quiz?: Quiz;
};

export type Attempt = GradedResult & {
  _id: string;
  quiz: string;
  user: string;
  attempt: number;
  submittedAt: string;
};

export type AttemptInfo = {
  attemptsUsed: number;
  maxAttempts: number;
  availability: "AVAILABLE" | "CLOSED" | "NOT_YET";
  lastAttempt: Attempt | null;
  history: { attempt: number; score: number; totalPoints: number; submittedAt: string }[];
  showCorrectAnswers: boolean;
  quiz: Quiz;
};

export const QUIZ_TYPES: Record<Quiz["quizType"], string> = {
  GRADED_QUIZ: "Graded Quiz",
  PRACTICE_QUIZ: "Practice Quiz",
  GRADED_SURVEY: "Graded Survey",
  UNGRADED_SURVEY: "Ungraded Survey",
};

export const ASSIGNMENT_GROUPS: Record<Quiz["assignmentGroup"], string> = {
  QUIZZES: "Quizzes",
  EXAMS: "Exams",
  ASSIGNMENTS: "Assignments",
  PROJECT: "Project",
};

export const SHOW_CORRECT_ANSWERS: Record<Quiz["showCorrectAnswers"], string> = {
  IMMEDIATELY: "Immediately after submitting",
  AFTER_LAST_ATTEMPT: "After the last attempt",
  AFTER_DUE_DATE: "After the due date",
  NEVER: "Never",
};

export const QUESTION_TYPES: Record<QuestionType, string> = {
  MULTIPLE_CHOICE: "Multiple Choice",
  TRUE_FALSE: "True/False",
  FILL_IN_BLANK: "Fill in the Blank",
};

export const yesNo = (value: boolean) => (value ? "Yes" : "No");

export const maxAttempts = (quiz: Quiz) =>
  quiz.multipleAttempts ? Math.max(1, quiz.howManyAttempts || 1) : 1;

export const totalPoints = (questions: Question[]) =>
  questions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);

export function formatDate(iso?: string | null) {
  if (!iso) return "—";
  return new Date(iso)
    .toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    })
    .replace(",", " at");
}

// <input type="datetime-local"> works in local time without a zone
export function toLocalInput(iso?: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
export const fromLocalInput = (value: string) =>
  value ? new Date(value).toISOString() : null;

export function availabilityOf(quiz: Quiz, now = new Date()) {
  if (quiz.untilDate && now > new Date(quiz.untilDate)) {
    return { state: "CLOSED" as const, label: "Closed" };
  }
  if (quiz.availableDate && now < new Date(quiz.availableDate)) {
    return {
      state: "NOT_YET" as const,
      label: `Not available until ${formatDate(quiz.availableDate)}`,
    };
  }
  return { state: "AVAILABLE" as const, label: "Available" };
}

let counter = 0;
export const tempId = () => `new-${Date.now()}-${counter++}`;

export function newQuestion(type: QuestionType = "MULTIPLE_CHOICE"): Question {
  return {
    _id: tempId(),
    type,
    title: "New Question",
    points: 1,
    question: "",
    choices:
      type === "MULTIPLE_CHOICE"
        ? [
            { _id: tempId(), text: "", correct: true },
            { _id: tempId(), text: "", correct: false },
          ]
        : [],
    correctAnswer: true,
    blanks: type === "FILL_IN_BLANK" ? [""] : [],
  };
}
