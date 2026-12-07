import axios from "axios";
import type { Course } from "../store/coursesStore";
import type { CourseModule } from "../store/modulesStore";
import type { Assignment } from "../store/assignmentsStore";
import type { User } from "../account/AccountContext";

export const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;
const USERS_API = `${HTTP_SERVER}/api/users`;
const MODULES_API = `${HTTP_SERVER}/api/modules`;
const ASSIGNMENTS_API = `${HTTP_SERVER}/api/assignments`;
const axiosWithCredentials = axios.create({ withCredentials: true });

// Courses (§5.4.5)
export const fetchAllCourses = async () => {
  const { data } = await axios.get(COURSES_API);
  return data as Course[];
};
export const findMyCourses = async () => {
  const { data } = await axiosWithCredentials.get(`${USERS_API}/current/courses`);
  return data as Course[];
};
export const createCourse = async (course: Partial<Course>) => {
  const { data } = await axiosWithCredentials.post(`${USERS_API}/current/courses`, course);
  return data as Course;
};
export const deleteCourse = async (courseId: string) => {
  const { data } = await axiosWithCredentials.delete(`${COURSES_API}/${courseId}`);
  return data;
};
export const updateCourse = async (course: Course) => {
  const { data } = await axiosWithCredentials.put(`${COURSES_API}/${course._id}`, course);
  return data as Course;
};

// Enrollments (§5.4.8, on your own)
export const enrollIntoCourse = async (courseId: string) => {
  await axiosWithCredentials.post(`${USERS_API}/current/courses/${courseId}`);
};
export const unenrollFromCourse = async (courseId: string) => {
  await axiosWithCredentials.delete(`${USERS_API}/current/courses/${courseId}`);
};

// People enrolled in a course (§6.4.3.5)
export const findUsersForCourse = async (courseId: string) => {
  const { data } = await axios.get(`${COURSES_API}/${courseId}/users`);
  return data as User[];
};

// Modules (§5.4.6)
export const findModulesForCourse = async (courseId: string) => {
  const { data } = await axios.get(`${COURSES_API}/${courseId}/modules`);
  return data as CourseModule[];
};
export const createModuleForCourse = async (
  courseId: string,
  module: { name: string },
) => {
  const { data } = await axiosWithCredentials.post(`${COURSES_API}/${courseId}/modules`, module);
  return data as CourseModule;
};
export const deleteModule = async (moduleId: string) => {
  const { data } = await axiosWithCredentials.delete(`${MODULES_API}/${moduleId}`);
  return data;
};
export const updateModule = async (module: CourseModule) => {
  const { data } = await axiosWithCredentials.put(`${MODULES_API}/${module._id}`, module);
  return data as CourseModule;
};

// Assignments (§5.4.7, on your own)
export const findAssignmentsForCourse = async (courseId: string) => {
  const { data } = await axios.get(`${COURSES_API}/${courseId}/assignments`);
  return data as Assignment[];
};
export const findAssignmentById = async (assignmentId: string) => {
  const { data } = await axios.get(`${ASSIGNMENTS_API}/${assignmentId}`);
  return data as Assignment;
};
export const createAssignmentForCourse = async (
  courseId: string,
  assignment: Assignment,
) => {
  const { data } = await axiosWithCredentials.post(`${COURSES_API}/${courseId}/assignments`, assignment);
  return data as Assignment;
};
export const updateAssignment = async (assignment: Assignment) => {
  const { data } = await axiosWithCredentials.put(`${ASSIGNMENTS_API}/${assignment._id}`, assignment);
  return data as Assignment;
};
export const deleteAssignment = async (assignmentId: string) => {
  const { data } = await axiosWithCredentials.delete(`${ASSIGNMENTS_API}/${assignmentId}`);
  return data;
};
