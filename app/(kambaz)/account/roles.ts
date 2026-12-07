import type { User } from "./AccountContext";

// Faculty-side roles can create and edit course content and quizzes
export const EDITOR_ROLES = ["FACULTY", "ADMIN", "TA"];

export const isFaculty = (user: User | null | undefined) =>
  !!user && EDITOR_ROLES.includes(user.role);
