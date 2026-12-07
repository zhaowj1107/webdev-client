import axios from "axios";
import type { AttemptInfo, Attempt, Quiz, GradedResult, AnswerMap } from "./types";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;
const QUIZZES_API = `${HTTP_SERVER}/api/quizzes`;
const api = axios.create({ withCredentials: true });

const toList = (answers: AnswerMap) =>
  Object.entries(answers).map(([question, answer]) => ({ question, answer }));

export const findQuizzesForCourse = async (courseId: string) =>
  (await api.get(`${COURSES_API}/${courseId}/quizzes`)).data as Quiz[];
export const createQuiz = async (courseId: string, quiz: Partial<Quiz> = {}) =>
  (await api.post(`${COURSES_API}/${courseId}/quizzes`, quiz)).data as Quiz;
export const findQuiz = async (quizId: string) =>
  (await api.get(`${QUIZZES_API}/${quizId}`)).data as Quiz;
export const updateQuiz = async (quiz: Quiz) =>
  (await api.put(`${QUIZZES_API}/${quiz._id}`, quiz)).data as Quiz;
export const setPublished = async (quizId: string, published: boolean) =>
  (await api.put(`${QUIZZES_API}/${quizId}/publish`, { published })).data as Quiz;
export const deleteQuiz = async (quizId: string) =>
  (await api.delete(`${QUIZZES_API}/${quizId}`)).data;
export const copyQuiz = async (quizId: string, courseId: string) =>
  (await api.post(`${QUIZZES_API}/${quizId}/copy`, { courseId })).data as Quiz;
export const previewQuiz = async (quizId: string, answers: AnswerMap) =>
  (await api.post(`${QUIZZES_API}/${quizId}/preview`, { answers: toList(answers) })).data as GradedResult;
export const findMyAttempts = async (quizId: string) =>
  (await api.get(`${QUIZZES_API}/${quizId}/attempts/current`)).data as AttemptInfo;
export const submitAttempt = async (
  quizId: string,
  answers: AnswerMap,
  accessCode: string,
  startedAt: string,
) =>
  (await api.post(`${QUIZZES_API}/${quizId}/attempts`, {
    answers: toList(answers),
    accessCode,
    startedAt,
  })).data as Attempt;
