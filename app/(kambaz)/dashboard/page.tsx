"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";
import { useAccountContext } from "../account/AccountContext";
import { isFaculty } from "../account/roles";

const field = "block w-full rounded border border-neutral-300 px-3 py-1.5";

export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const addCourse = useCoursesStore((state) => state.addCourse);
  const deleteCourse = useCoursesStore((state) => state.deleteCourse);
  const updateCourse = useCoursesStore((state) => state.updateCourse);
  const { currentUser } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [myCourseIds, setMyCourseIds] = useState<string[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // All courses come from GET /api/courses; the signed-in user's courses
  // from GET /api/users/current/courses (§5.4.5.1).
  useEffect(() => {
    const load = async () => {
      try {
        setCourses(await client.fetchAllCourses());
        if (currentUser) {
          const mine = await client.findMyCourses();
          setMyCourseIds(mine.map((c) => c._id));
        } else {
          setMyCourseIds([]);
        }
        setError(null);
      } catch {
        setError("Unable to reach the Kambaz server.");
      }
    };
    load();
  }, [currentUser, setCourses]);

  const report = (e: unknown) =>
    setError(
      axios.isAxiosError(e) && e.response?.status === 401
        ? "Sign in as faculty to change courses."
        : "Request failed. Is the server running?",
    );

  const onAddCourse = async () => {
    try {
      const { _id, ...rest } = course;
      void _id;
      const created = await client.createCourse(rest);
      addCourse(created);
      setMyCourseIds([...myCourseIds, created._id]);
      setError(null);
    } catch (e) {
      report(e);
    }
  };
  const onUpdateCourse = async () => {
    try {
      const saved = await client.updateCourse(course);
      updateCourse(saved);
      setError(null);
    } catch (e) {
      report(e);
    }
  };
  const onDeleteCourse = async (courseId: string) => {
    try {
      await client.deleteCourse(courseId);
      deleteCourse(courseId);
      setMyCourseIds(myCourseIds.filter((id) => id !== courseId));
    } catch (e) {
      report(e);
    }
  };
  const onToggleEnroll = async (courseId: string) => {
    try {
      if (myCourseIds.includes(courseId)) {
        await client.unenrollFromCourse(courseId);
        setMyCourseIds(myCourseIds.filter((id) => id !== courseId));
      } else {
        await client.enrollIntoCourse(courseId);
        setMyCourseIds([...myCourseIds, courseId]);
      }
    } catch (e) {
      report(e);
    }
  };

  // Signed out: every course. Signed in: enrolled courses, or all of them
  // with the Enrollments toggle on.
  const visibleCourses =
    currentUser && !showAll
      ? courses.filter((c) => myCourseIds.includes(c._id))
      : courses;

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title" className="flex items-center justify-between">
        Dashboard
        {currentUser && !faculty && (
          <button
            type="button"
            id="wd-enrollments-toggle"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "My Courses" : "Enrollments"}
          </button>
        )}
      </h1>
      <hr />
      {error && (
        <p id="wd-dashboard-error" className="mt-2 rounded bg-red-100 px-3 py-2 text-red-800">
          {error}
        </p>
      )}
      {faculty && (
      <>
      <h5 className="mt-3 flex flex-wrap items-center gap-2 text-lg font-semibold">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={onAddCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={onUpdateCourse}
        >
          Update
        </button>
      </h5>
      <div id="wd-course-form" className="mt-2 mb-3 grid max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="text-sm text-neutral-600">Course name</span>
          <input
            className={field}
            value={course.name}
            onChange={(e) => setCourse({ ...course, name: e.target.value })}
            id="wd-course-name"
          />
        </label>
        <label>
          <span className="text-sm text-neutral-600">Course number</span>
          <input
            className={field}
            value={course.number}
            onChange={(e) => setCourse({ ...course, number: e.target.value })}
            id="wd-course-number"
          />
        </label>
        <label>
          <span className="text-sm text-neutral-600">Start date</span>
          <input
            type="date"
            className={field}
            value={course.startDate}
            onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
            id="wd-course-start-date"
          />
        </label>
        <label className="sm:col-span-2">
          <span className="text-sm text-neutral-600">Description</span>
          <textarea
            className={field}
            rows={3}
            value={course.description}
            onChange={(e) =>
              setCourse({ ...course, description: e.target.value })
            }
            id="wd-course-description"
          />
        </label>
      </div>
      </>
      )}
      {currentUser && !faculty && visibleCourses.length === 0 && !showAll && (
        <p id="wd-dashboard-empty" className="mt-3 rounded bg-neutral-100 px-3 py-3">
          You are not enrolled in any course yet. Click <b>Enrollments</b> to browse all courses and enroll.
        </p>
      )}
      <hr />
      <h2 id="wd-dashboard-published">
        Published Courses ({visibleCourses.length})
      </h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {visibleCourses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            canEdit={faculty}
            onEdit={() => setCourse(c)}
            onDelete={() => onDeleteCourse(c._id)}
            enrolled={currentUser ? myCourseIds.includes(c._id) : undefined}
            onToggleEnroll={currentUser && !faculty ? () => onToggleEnroll(c._id) : undefined}
          />
        ))}
      </div>
    </div>
  );
}
