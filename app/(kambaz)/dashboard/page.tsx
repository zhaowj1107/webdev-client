"use client";

import { useState } from "react";
import CourseCard from "./CourseCard";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";
import { useEnrollmentsStore } from "../store/enrollmentsStore";
import { useAccountContext } from "../account/AccountContext";

const field =
  "block w-full rounded border border-neutral-300 px-3 py-1.5";

export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const addCourse = useCoursesStore((state) => state.addCourse);
  const updateCourse = useCoursesStore((state) => state.updateCourse);
  const enrollments = useEnrollmentsStore((state) => state.enrollments);
  const enroll = useEnrollmentsStore((state) => state.enroll);
  const unenroll = useEnrollmentsStore((state) => state.unenroll);
  const { currentUser } = useAccountContext();
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [showAll, setShowAll] = useState(false);

  const isEnrolled = (courseId: string) =>
    !!currentUser &&
    enrollments.some(
      (e) => e.user === currentUser._id && e.course === courseId,
    );
  // Signed out: show every course. Signed in: only enrolled courses,
  // unless the Enrollments toggle is on.
  const visibleCourses =
    currentUser && !showAll
      ? courses.filter((c) => isEnrolled(c._id))
      : courses;

  const add = () => {
    const created = addCourse(course);
    if (currentUser) enroll(currentUser._id, created._id);
  };

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title" className="flex items-center justify-between">
        Dashboard
        {currentUser && (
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
      <h5 className="mt-3 flex flex-wrap items-center gap-2 text-lg font-semibold">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={add}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={() => updateCourse(course)}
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
            onEdit={() => setCourse(c)}
            enrolled={currentUser ? isEnrolled(c._id) : undefined}
            onToggleEnroll={
              currentUser
                ? () =>
                    isEnrolled(c._id)
                      ? unenroll(currentUser._id, c._id)
                      : enroll(currentUser._id, c._id)
                : undefined
            }
          />
        ))}
      </div>
    </div>
  );
}
