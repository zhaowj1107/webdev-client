"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaCheckCircle, FaPlus, FaSearch } from "react-icons/fa";
import { IoEllipsisVertical, IoRocketOutline } from "react-icons/io5";
import { MdDoNotDisturbAlt } from "react-icons/md";
import { BsCaretDownFill } from "react-icons/bs";
import * as client from "../../../quizzes/client";
import { availabilityOf, formatDate, type Quiz } from "../../../quizzes/types";
import { useAccountContext } from "../../../account/AccountContext";
import { isFaculty } from "../../../account/roles";
import { useCoursesStore } from "../../../store/coursesStore";

type SortKey = "name" | "dueDate" | "availableDate";

function sortQuizzes(quizzes: Quiz[], key: SortKey) {
  const time = (value?: string | null) => (value ? new Date(value).getTime() : Infinity);
  return [...quizzes].sort((a, b) =>
    key === "name"
      ? a.title.localeCompare(b.title)
      : time(a[key]) - time(b[key]),
  );
}

export default function Quizzes() {
  const { cid } = useParams();
  const courseId = String(cid);
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const courses = useCoursesStore((state) => state.courses);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("dueDate");
  const [search, setSearch] = useState("");
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [copyFor, setCopyFor] = useState<string | null>(null);
  const [error, setError] = useState("");
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    client
      .findQuizzesForCourse(courseId)
      .then(setQuizzes)
      .catch(() => setError("Unable to load quizzes."))
      .finally(() => setLoaded(true));
  }, [courseId, currentUser]);

  // Close the context menu on an outside click
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuFor(null);
        setCopyFor(null);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const addQuiz = async () => {
    const quiz = await client.createQuiz(courseId);
    router.push(`/courses/${courseId}/quizzes/${quiz._id}/edit`);
  };
  const togglePublish = async (quiz: Quiz) => {
    const saved = await client.setPublished(quiz._id, !quiz.published);
    setQuizzes(quizzes.map((q) => (q._id === quiz._id ? { ...q, published: saved.published } : q)));
    setMenuFor(null);
  };
  const removeQuiz = async (quiz: Quiz) => {
    if (!window.confirm(`Delete "${quiz.title}"?`)) return;
    await client.deleteQuiz(quiz._id);
    setQuizzes(quizzes.filter((q) => q._id !== quiz._id));
    setMenuFor(null);
  };
  const copyTo = async (quiz: Quiz, targetCourse: string) => {
    const copy = await client.copyQuiz(quiz._id, targetCourse);
    if (targetCourse === courseId) setQuizzes([...quizzes, { ...copy, questionCount: quiz.questionCount }]);
    setMenuFor(null);
    setCopyFor(null);
  };

  const visible = sortQuizzes(
    quizzes.filter((q) => q.title.toLowerCase().includes(search.toLowerCase())),
    sortKey,
  );

  return (
    <div id="wd-quizzes">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="relative">
          <FaSearch className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-neutral-500" />
          <input
            id="wd-search-quiz"
            placeholder="Search for Quiz"
            className="rounded border border-neutral-300 py-1.5 pr-3 pl-9 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1 text-sm">
            Sort by
            <select
              id="wd-quiz-sort"
              className="rounded border border-neutral-300 px-2 py-1"
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
            >
              <option value="name">Name</option>
              <option value="dueDate">Due date</option>
              <option value="availableDate">Available date</option>
            </select>
          </label>
          {faculty && (
            <button
              type="button"
              id="wd-add-quiz"
              className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
              onClick={addQuiz}
            >
              <FaPlus /> Quiz
            </button>
          )}
        </div>
      </div>
      {error && <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      <div className="border border-neutral-300">
        <h3 className="m-0 flex items-center gap-2 bg-neutral-200 px-3 py-3 text-lg font-semibold">
          <BsCaretDownFill /> Assignment Quizzes
        </h3>
        {loaded && visible.length === 0 && (
          <p id="wd-quizzes-empty" className="m-0 px-3 py-6 text-center text-neutral-600">
            {faculty
              ? "No quizzes yet. Click the + Quiz button to add one."
              : "There are no quizzes available in this course."}
          </p>
        )}
        <ul id="wd-quiz-list" className="m-0 list-none p-0">
          {visible.map((quiz) => {
            const availability = availabilityOf(quiz);
            return (
              <li
                key={quiz._id}
                className="wd-quiz-list-item flex items-center gap-3 border-t border-neutral-300 border-l-[3px] border-l-green-600 bg-white px-3 py-3"
              >
                <IoRocketOutline className="shrink-0 text-2xl text-green-700" />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/courses/${courseId}/quizzes/${quiz._id}`}
                    className="wd-quiz-title font-semibold text-neutral-900 no-underline hover:underline"
                  >
                    {quiz.title}
                  </Link>
                  <div className="mt-1 text-sm text-neutral-600">
                    <b className={availability.state === "AVAILABLE" ? "text-green-700" : ""}>
                      {availability.label}
                    </b>
                    {" | "}
                    <b>Due</b> {formatDate(quiz.dueDate)}
                    {" | "}
                    {quiz.points} pts
                    {" | "}
                    {quiz.questionCount ?? 0} Questions
                    {!faculty && currentUser && (
                      <>
                        {" | "}
                        <b>Score</b>{" "}
                        {quiz.lastScore !== null && quiz.lastScore !== undefined
                          ? `${quiz.lastScore}/${quiz.lastTotal}`
                          : "—"}
                      </>
                    )}
                  </div>
                </div>
                {faculty && (
                  <div className="relative flex items-center gap-3" ref={menuFor === quiz._id ? menuRef : undefined}>
                    <button
                      type="button"
                      className="wd-quiz-publish text-xl"
                      title={quiz.published ? "Published (click to unpublish)" : "Unpublished (click to publish)"}
                      onClick={() => togglePublish(quiz)}
                    >
                      {quiz.published ? (
                        <FaCheckCircle className="text-green-600" />
                      ) : (
                        <MdDoNotDisturbAlt className="text-neutral-500" />
                      )}
                    </button>
                    <button
                      type="button"
                      className="wd-quiz-menu text-xl"
                      title="Quiz options"
                      onClick={() => setMenuFor(menuFor === quiz._id ? null : quiz._id)}
                    >
                      <IoEllipsisVertical />
                    </button>
                    {menuFor === quiz._id && (
                      <div className="wd-quiz-context-menu absolute top-8 right-0 z-20 w-56 rounded border border-neutral-300 bg-white py-1 text-sm shadow-lg">
                        <button
                          type="button"
                          className="block w-full px-3 py-1.5 text-left hover:bg-neutral-100"
                          onClick={() => router.push(`/courses/${courseId}/quizzes/${quiz._id}`)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="wd-quiz-delete block w-full px-3 py-1.5 text-left hover:bg-neutral-100"
                          onClick={() => removeQuiz(quiz)}
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          className="block w-full px-3 py-1.5 text-left hover:bg-neutral-100"
                          onClick={() => togglePublish(quiz)}
                        >
                          {quiz.published ? "Unpublish" : "Publish"}
                        </button>
                        <div className="border-t border-neutral-200 px-3 pt-1.5 text-xs text-neutral-500">Sort</div>
                        {(["name", "dueDate", "availableDate"] as SortKey[]).map((key) => (
                          <button
                            key={key}
                            type="button"
                            className="block w-full px-5 py-1 text-left hover:bg-neutral-100"
                            onClick={() => {
                              setSortKey(key);
                              setMenuFor(null);
                            }}
                          >
                            {sortKey === key ? "✓ " : ""}
                            {key === "name" ? "By name" : key === "dueDate" ? "By due date" : "By available date"}
                          </button>
                        ))}
                        <button
                          type="button"
                          className="block w-full border-t border-neutral-200 px-3 py-1.5 text-left hover:bg-neutral-100"
                          onClick={() => setCopyFor(copyFor === quiz._id ? null : quiz._id)}
                        >
                          Copy to course…
                        </button>
                        {copyFor === quiz._id && (
                          <div className="max-h-40 overflow-y-auto">
                            {courses.map((c) => (
                              <button
                                key={c._id}
                                type="button"
                                className="block w-full truncate px-5 py-1 text-left hover:bg-neutral-100"
                                onClick={() => copyTo(quiz, c._id)}
                              >
                                {c.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
